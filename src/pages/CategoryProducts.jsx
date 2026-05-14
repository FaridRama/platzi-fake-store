import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spinner } from "flowbite-react";
import CardList from "../components/CardList";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";

export default function CategoryProducts() {
  // mengambil path dinamis, nama path dinamis disimpen di { }
  const { categoryId } = useParams();
  const [category, setCategory] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPagesChange = (page) => {
    setCurrentPage(page);
    // refresh data di paginationnya
    getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage); 
  }

  function updateSearchValue(value) {
    // simpan value dari props updateSearch dari FilterComp.jsx ke state
    setSearch(value);
    getCategoryProducts(
      "https://api.escuelajs.co/api/v1/products/?categoryId=" +
        categoryId +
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
      newProducts.sort((a, b) => b.price - a.price);
    } else if (type == "harga termahal") {
      newProducts.sort((a, b) => a.price - b.price);
    } else if (type == "alfabet a-z") {
      // mengurutkan string : localeCompare
      newProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type == "alfabet z-a") {
      newProducts.sort((a, b) => b.title.localeCompare(a.title));
    }
    // simpan hasil pengurutan ke state
    setProducts(newProducts);
  }

  async function getCategory() {
    const url = "https://api.escuelajs.co/api/v1/categories/" + categoryId;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state categoryProducts dengan data dari API (result)
      setCategory(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getCategoryProducts(
    url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=4" + "&offset=" + currentPage,
  ) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state categoryProducts dengan data dari API (result)
      setProducts(result)
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getCategory();
    getCategoryProducts();
  }, []);

  if (loading == true) {
    return (
      <div className="block mx-auto mt-50 w-50">
        <Spinner color="info" aria-label="Pink spinner example" /> Sedang memuat
        data...
      </div>
    );
  }
  return (
    <>
      <h1 className="text-3xl font-bold m-10">
        Produk Kategori {category.name}
      </h1>
      <FilterComp
        updateSearchValue={updateSearchValue}
        sortProduct={sortProduct}
      />
      <CardList data={products} type={"product"} />
      <PaginationComp currentPage={currentPage} onPageChange={onPagesChange} totalPages={10} />
    </>
  );
}
