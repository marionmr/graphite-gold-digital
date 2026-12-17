import { marketingPackages, websitePackages } from "@/data/site";

export const catalogue = [...websitePackages, ...marketingPackages];

// Only accept real packages. A shared selection can contain one website,
// one social plan and any combination of the individual extras.
export function selectionFromRequest(value = "") {
  const values = value.split(" + ");
  const categories = new Set<string>();
  return catalogue
    .filter((p) => {
      if (!values.includes(p.formValue) || (p.category !== "extra" && categories.has(p.category)))
        return false;
      categories.add(p.category);
      return true;
    })
    .map((p) => p.name);
}

export function estimate(names: string[]) {
  const selected = catalogue.filter((p) => names.includes(p.name));
  let once = 0,
    monthly = 0;
  for (const pkg of selected) {
    if (pkg.monthly) monthly += Number(pkg.price);
    else once += Number(pkg.price);
  }
  return {
    once,
    monthly,
    firstMonth: once + monthly,
    request: selected.map((p) => p.formValue).join(" + "),
  };
}
