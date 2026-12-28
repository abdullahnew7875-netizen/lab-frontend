import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import { add } from "./store.js";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts);
  }, []);

  const table = useReactTable({
    data: products,
    getCoreRowModel: getCoreRowModel(),
    columns: [
      { accessorKey: "name", header: "Name" },
      { accessorKey: "price", header: "Price ($)" },
      { id: "add", header: "Cart", cell: ({ row }) =>
        <button onClick={() => dispatch(add(row.original))}>Add {row.original.name}</button> },
    ],
  });

  return (
    <table border="1" cellPadding="8" style={{ margin: "12px auto" }}>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>{row.getVisibleCells().map((c) =>
            <td key={c.id}>{flexRender(c.column.columnDef.cell, c.getContext())}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
