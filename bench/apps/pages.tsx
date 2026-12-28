import React, { memo, useState } from "react";
import { useSelect } from "./connect";
import { text } from "./dom";

const ContactCard = memo(({ id }: { id: number }) => {
  const contact = useSelect("contact", id);
  return (
    <li id={`contact-${id}`}>
      {contact && (
        <>
          <b>{contact.name}</b> {contact.email}, {contact.city}
        </>
      )}
    </li>
  );
});

const InvoiceCard = memo(({ id }: { id: number }) => {
  const invoice = useSelect("invoice", id);
  return (
    <li id={`invoice-${id}`}>
      {invoice && (
        <>
          <b>${invoice.amount}</b> {invoice.paid ? "Paid" : "Due"}
        </>
      )}
    </li>
  );
});

function Outstanding() {
  return <p>Outstanding: ${useSelect("outstanding")}</p>;
}

export const pagesApp = (components: number) => {
  const ids = Array.from({ length: components }, (_, id) => id);
  const pageAt = (tick: number) => (tick % 2 ? "invoice" : "contact");
  return {
    App: () => {
      const [page, setPage] = useState("contact");
      const Card = page === "contact" ? ContactCard : InvoiceCard;
      return (
        <>
          <button id="open-contact" onClick={() => setPage("contact")}>
            Contacts
          </button>
          <button id="open-invoice" onClick={() => setPage("invoice")}>
            Invoices
          </button>
          {page === "invoice" && <Outstanding />}
          <ul>
            {ids.map((id) => (
              <Card key={`${page}-${id}`} id={id} />
            ))}
          </ul>
        </>
      );
    },
    step: (tick: number) =>
      document.getElementById(`open-${pageAt(tick)}`)!.click(),
    // The worker answers in order, so the last component to mount is the last to fill in.
    done: (tick: number) => !!text(`${pageAt(tick)}-${components - 1}`),
  };
};

/** Every page is a set of components whose values were never read before. */
export const browseApp = (components: number, pages: number) => {
  const first = (tick: number) => (tick % pages) * components;
  return {
    App: () => {
      const [page, setPage] = useState(0);
      return (
        <>
          <button id="next" onClick={() => setPage(page + 1)}>
            Next
          </button>
          <ul>
            {Array.from({ length: components }, (_, i) => (
              <ContactCard key={first(page) + i} id={first(page) + i} />
            ))}
          </ul>
        </>
      );
    },
    step: () => document.getElementById("next")!.click(),
    done: (tick: number) =>
      !!text(`contact-${first(tick) + components - 1}`),
  };
};
