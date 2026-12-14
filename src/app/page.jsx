import Image from "next/image";
import CustomerHomepageCardComponent from "../components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "../components/ProductHomepageCardComponent";
import { AppSidebar } from "@/components/app-sidebar";
// The class API (homework-api.noevchanmakara.site) no longer exists,
// so the site uses sample data in the same format.
import data from "@/data/customers.json";

export default function Home() {
  const customer = data.payload;

  return (
    <>
      {/* <div className="w-[90px]"> */}
      {/* <AppSidebar /> */}
      {/* </div> */}

      <div className="flex justify-center align-center m-auto items-center gap-5 min-h-screen">
        <div className="px-8 flex gap-3 justify-center ">
          <ProductHomepageCardComponent />
          <CustomerHomepageCardComponent customers={customer.length} />
        </div>
      </div>
    </>
  );
}
