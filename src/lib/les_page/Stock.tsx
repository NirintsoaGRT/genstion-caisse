import { useCherch } from "@/ChercheContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ChartSok } from "@/comps/ChartSok";
import Lits from "@/comps/Lits";
import { Selects } from "@/comps/Selects";
import { TableB } from "@/comps/TableB";
import { useProd } from "@/ProduitContext";

export default function Stock() {
  const { Products } = useProd();
  const { value, slct } = useCherch();
  const visibleProduits = Products.filter((product) => {
    if (value && !product.nomPro.includes(value)) {
      return false;
    }
    return true;
  });

  const sortProducts = (products: typeof Products) => {
    if (slct === "prix") {
      return products.sort((a, b) => a.prix - b.prix);
    } else if (slct === "quantiter") {
      return products.sort((a, b) => a.quatiter - b.quatiter);
    } else if (slct === "numero") {
      return products.sort((a, b) => a.numP.localeCompare(b.numP));
    }
    return products;
  };
  sortProducts(visibleProduits);

  return (
    <section className="flex bg-accent gap-x-7 pt-3">
      <div className=" pl-5  flex flex-col gap-3">
        <Card className="h-screen overflow-auto">
          <CardHeader>
            <CardTitle className="text-center p-3">
              {" "}
              liste des Produit dans le Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2 ">
              <Label>Option de filtre</Label>
              <div className="flex gap-x-32 pt-5">
                <Selects />
              </div>
              <div className="pt-3">
                <TableB products={visibleProduits} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div></div>
      </div>

      <div className="flex flex-col gap-4 pr-3">
        <ChartSok />
        <Lits />
      </div>
    </section>
  );
}
