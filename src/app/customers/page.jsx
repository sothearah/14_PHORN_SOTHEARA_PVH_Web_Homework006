"use client";

import { useEffect, useState } from "react";
import { Calendar, Eye, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function CustomerPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://homework-api.noevchanmakara.site/api/v1/customers")
      .then((res) => res.json())
      .then((data) => {
        setCustomers(data.payload);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = customers.filter((c) =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading)
    return <p className="p-6 text-muted-foreground">Loading customers...</p>;
  if (error) return <p className="p-6 text-destructive">Error: {error}</p>;

  return (
    <div className="p-6">
      {/* header and searchbar */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">List of All Customer</h1>

        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Search customers..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <Table  className="border border-gray-300 shadow-lg rounded-lg px-4 py-2">
        <TableHeader>
          <TableRow>
            <TableHead className="font-bold">Customer Name</TableHead>
            <TableHead className="font-bold">Birth Date</TableHead>
            <TableHead className="font-bold">Amount Spent</TableHead>
            <TableHead className="font-bold text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody >
          {filtered.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center text-muted-foreground"
              >
                No customer data available 
              </TableCell>
            </TableRow>
          ) : (
            filtered.map((customer) => (
              <TableRow key={customer.customerId}>
                <TableCell className="font-bold ">
                  {customer.firstName}
                  <p className="text-gray-500 truncate w-20 text-xs">
                    ID: {customer.customerId}
                  </p>
                </TableCell>
                <TableCell className="flex text-gray-500 gap-2 text-sm items-center">
                  {" "}
                  <Calendar className="w-3" /> {customer.birthDate}
                </TableCell>
                <TableCell className="font-bold text-green-700">
                  ${customer.moneySpent}
                </TableCell>
                <TableCell className="text-right">
                  <div className=" flex gap-2 justify-end">
                  <button className="border-gray-1 shadow-md px-3 py-1 rounded-lg flex gap-2 hover:bg-black/90 hover:text-white"><Eye />View Detail</button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
