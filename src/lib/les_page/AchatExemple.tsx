import { useState, useRef } from "react";
import { Tabsw } from "@/comps/Tabsw";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import Invoice from "./Invoice";


export default function Achat() {
  const [invoice, setInvoice] = useState({ productName: "", quantity: 0, total: 0 });
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePurchase = (productName: string, quantity: number, price: number) => {
    const total = quantity * price;
    setInvoice({ productName, quantity, total });
  };

  const handlePrint = useReactToPrint({
    contentRef: () => invoiceRef,
    documentTitle: "Facture",
    onAfterPrint: () => alert("Facture imprimée !")
  });
  

  return (
    <section className="flex h-screen">
      <div className="pl-5 pt-3">
        <Tabsw onPurchase={handlePurchase} />
        <Button onClick={handlePrint} className="mt-5">Imprimer la Facture</Button>
      </div>
      <div style={{ display: "none" }}>
        <Invoice ref={invoiceRef} invoice={invoice} />
      </div>
    </section>
  );


// //   Explications :

//     Installation de react-to-print : Assurez-vous que la bibliothèque est installée correctement dans votre projet.

//     Création du composant Invoice : Ce composant affiche les détails de la facture. Utilisez React.forwardRef pour permettre à react-to-print de le référencer correctement.

//     Utilisation de useReactToPrint :

//         useReactToPrint est un hook qui crée une fonction d'impression (handlePrint).

//         Référencez le composant Invoice en utilisant invoiceRef.

//         Ajoutez un bouton "Imprimer la Facture" qui appelle handlePrint pour lancer l'impression.
}
