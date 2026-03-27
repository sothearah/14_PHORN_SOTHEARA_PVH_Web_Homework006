import Image from "next/image";
import CustomerHomepageCardComponent from "../components/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "../components/ProductHomepageCardComponent";
import { AppSidebar } from "@/components/app-sidebar";

export default async function Home() {
  const res = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/customers",
  );
  const data = await res.json();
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
