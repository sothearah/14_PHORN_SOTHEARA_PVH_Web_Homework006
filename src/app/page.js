import Image from "next/image";
import CustomerHomepageCardComponent from "./components/CardComponent/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "./components/CardComponent/ProductHomepageCardComponent";

export default function Home() {
  return (
    <>
      <CustomerHomepageCardComponent />
      {/* <ProductHomepageCardComponent /> */}
    </>
  );
}
