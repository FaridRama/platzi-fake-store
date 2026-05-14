import CardList from "../components/CardList";
import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPagesChange = (page) => {
    setCurrentPage(page);
    // refresh data di paginationnya
    getProducts(
      "https://api.escuelajs.co/api/v1/products?" +
        "&limit=4" +
        "&offset=" +
        currentPage,
    );
  };

  function updateSearchValue(value) {
    // simpan value dari props updateSearch dari FilterComp.jsx ke state
    setSearch(value);
    getProducts(
      "https://api.escuelajs.co/api/v1/products?" +
        "&title=" +
        search +
        "&limit=4" +
        "&offset=",
    );
  }


  function sortProduct(type) {
    // copy data dari state untuk diproses pengurutan fungsi JS
    const newProducts = [...products]; // ... adalah spread operator
    if (type == "harga termurah") {
      // fungsi JS untuk mengurutkan nilai number : .sort(-)
      newProducts.sort((a, b) => a.price - b.price);
    } else if (type == "harga termahal") {
      newProducts.sort((a, b) => b.price - a.price);
    } else if (type == "alfabet a-z") {
      // mengurutkan string : localeCompare
      newProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type == "alfabet z-a") {
      newProducts.sort((a, b) => b.title.localeCompare(a.title));
    }
    // simpan hasil pengurutan ke state
    setProducts(newProducts);
  }

  async function getProducts(
    url = "https://api.escuelajs.co/api/v1/products?" +
      "&limit=4" +
      "&offset=" + 
      currentPage,
  ) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state Products dengan data dari API (result)
      setProducts(result);
      // mengganti loading state jadi false untuk menghilangkan spinner
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  // memanggil/menjalankan getData API pas baru dibuka halamannya
  useEffect(() => {
    getProducts();
  }, []);

  // jika loading true, return pake yang ini
  if (loading == true) {
    return (
      <div className="block mx-auto mt-50 w-50">
        <Spinner color="info" aria-label="Pink spinner example" /> Sedang memuat
        data...
      </div>
    );
  }

  return (
    <div className="mx-15 my-5">
      <h1 className="font-bold text-2xl m-15">Daftar lengkap Produk</h1>
      <FilterComp
        updateSearchValue={updateSearchValue}
        sortProduct={sortProduct}
      />
      <CardList data={products} type={"product"}></CardList>
      <PaginationComp
        currentPage={currentPage}
        onPageChange={onPagesChange}
        totalPages={10}
      />
    </div>
  );
}
