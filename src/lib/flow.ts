// A continuous surface, parameterised along and around a loop. The three
// profiles share a mesh, so switching forms doesn't allocate new GPU buffers.
const vertex = `
attribute vec2 uv;
uniform vec2 view;
uniform float time;
uniform float form;
uniform float aspect;
varying vec3 normal;
varying vec3 position;
varying vec2 coord;
const float TAU = 6.28318530718;
mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }

vec3 point(vec2 st) {
  float t = st.x * TAU;
  float v = st.y * TAU;
  float phase = time * .24;
  vec3 p;
  if (form < .5) {
    // A continuous lemniscate
    vec3 center = vec3(.99*cos(t), .48*sin(2.*t), .42*sin(t));
    vec3 tangent = normalize(vec3(-.99*sin(t), .96*cos(2.*t), .42*cos(t)));
    vec3 side = normalize(cross(tangent,vec3(0.,0.,1.)));
    vec2 section = turn(t*1.+.35*sin(phase)+.95)*vec2(.36*cos(v),.23*sin(v));
    p = center + side*section.x + cross(side,tangent)*section.y;
    p.yz = turn(.30) * p.yz;
    p.xy = turn(.55) * p.xy;
  } else if (form < 1.5) {
    // Trefoil
    vec2 side = turn(t * 3. + .3*sin(phase)) * vec2(.28*cos(v),.215*sin(v));
    float radius = .72 + .33*cos(3.*t);
    vec3 outDir = vec3(cos(2.*t),sin(2.*t),0.);
    vec3 tangent = normalize(vec3(-2.*radius*sin(2.*t),2.*radius*cos(2.*t),1.35*cos(3.*t)) - .99*sin(3.*t)*outDir);
    vec3 axis = normalize(cross(outDir,tangent));
    p = vec3(radius*cos(2.*t),radius*sin(2.*t),.45*sin(3.*t)) + side.x*cross(tangent,axis) + side.y*axis;
    p.xz = turn(.38) * p.xz;
    p.xy = turn(-.23) * p.xy;
  } else {
    vec2 side = turn(t * 2. + sin(phase)*.36) * vec2(.44*cos(v),.28*sin(v));
    float radius = .72 + side.x + .08*cos(4.*t);
    p = vec3(radius*cos(t),radius*sin(t),side.y + .49*sin(t*3.));
    p.yz = turn(.7) * p.yz;
    p.xy = turn(-.58) * p.xy;
  }
  p.xz = turn(view.x + .070*sin(phase)) * p.xz;
  p.yz = turn(view.y + .065*sin(phase*1.6)) * p.yz;
  return p;
}
void main() {
  vec3 p = point(uv);
  vec3 u = point(uv + vec2(.0002,0.)) - point(uv - vec2(.0002,0.));
  vec3 v = point(uv + vec2(0.,.0002)) - point(uv - vec2(0.,.0002));
  normal = normalize(cross(u,v));
  coord = uv;
  position = p;
  gl_Position = vec4(p.x/aspect,p.y,-p.z*.65,1.49 - p.z*.085);
}
`;
const fragment = `
precision highp float;
varying vec3 normal;
varying vec3 position;
varying vec2 coord;
float glow(float v, float width) {return exp(-abs(v) * width);}
void main() {
  vec3 n = normalize(normal);
  vec3 eye = normalize(vec3(0.,0.,12.)-position);
  if (dot(n,eye) < 0.) n = -n;
  vec3 r = reflect(-eye,n);
  float edge = 1.-max(0.,dot(n,eye));
  float fresnel = pow(edge,3.);
  float y = r.y*.82 + r.x*.45 + .22*sin(r.z*3.+position.x*2.);
  float x = r.y*.4 - r.x*.74 + .14*r.z;
  float z = r.z + position.y*.25;
  vec3 blue=vec3(.035,.22,1.);
  vec3 ice=vec3(.80,.94,1.);
  vec3 cobalt=vec3(.034,.06,.42);
  vec3 col = vec3(.003,.008,.035);
  col += cobalt * (.37+.35*sin(x*9. + z*2.));
  col += blue * (.91*glow(y-.35,6.8) + .80*glow(x-.55,9.));
  col += blue * (.9*glow(y+.56,6.) + .88*glow(y-.84,7.));
  col += ice * (.9*glow(y-.42,45.) + .85*glow(x-.52,58.) + .40*glow(y+.55,44.));
  col += vec3(.20,.42,1.) * (glow(y-.42,12.) + glow(x-.52,16.));
  col += ice * glow(z-.86,62.) * smoothstep(.1,.48,r.x);
  float ribs = .5+.5*cos(coord.y * 6.2831853 * 126.);
  col *= .84+.16*ribs;
  col += (blue + .58*ice) * fresnel;
  col *= smoothstep(-1.35,.72,position.z)*.95+.075;
  col = pow(col,vec3(1.14));
  col += vec3(.4,.42,.48) * smoothstep(.1,.45,x) * glow(z-.62,7.);
  col += vec3(.35,.202,.67) * glow(y+.89,9.) * (.35+.65*abs(r.x));
  col += vec3(.19,.42,.86) * pow(edge,7.);
  col += vec3(.55,.65,.85) * smoothstep(.52,.61,y) * (1.-smoothstep(.5,.85,y)) * smoothstep(.04,.14,z);
  gl_FragColor = vec4(col,1.);
}
`;
export function makeFlow(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const rows = 192,
    cols = 64;
  const uv = [],
    idx = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= cols; j++) {
      uv.push(i / rows, j / cols);
      if (i === rows || j === cols) continue;
      const a = i * (cols + 1) + j,
        b = a + cols + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const vertices = gl.createBuffer(),
    indices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const attribute = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(attribute);
  gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const view = gl.getUniformLocation(program, "view");
  const time = gl.getUniformLocation(program, "time");
  const form = gl.getUniformLocation(program, "form");
  const aspect = gl.getUniformLocation(program, "aspect");
  return {
    render(x: number, y: number, t: number, shape: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(view, x, y);
      gl.uniform1f(time, t);
      gl.uniform1f(form, shape);
      gl.uniform1f(aspect, canvas.width / canvas.height);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteProgram(program);
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
    },
  };
}
