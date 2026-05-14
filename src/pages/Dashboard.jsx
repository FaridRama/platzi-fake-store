import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import CardProfileComp from "../components/CardProfileComp";

export default function Dashboard() {
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getDataProfile() {
    const url = "https://api.escuelajs.co/api/v1/users/1";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // isi state Products dengan data dari API (result)
      console.log(result);
      setProfile(result);
      // mengganti loading state jadi false untuk menghilangkan spinner
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  // memanggil/menjalankan getData API pas baru dibuka halamannya
  useEffect(() => {
    getDataProfile();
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
      <CardProfileComp item={profile} />
    </div>
  );
}
