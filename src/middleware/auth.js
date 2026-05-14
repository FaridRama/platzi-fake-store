import { redirect } from "react-router-dom";

export function auth() {
    const access_token = localStorage.getItem("access_token");

    // cek jika di localstorage ada access_token maka halaman gaboleh di akses
    if (!access_token) {
        //  perpindahan halaman :
        // 1. navigate : jika func dipanggil lewat event (onChange, dsb)
        // 2. redirect : jika func biasa bukan dari on
        return redirect("/login")
    }
    // kalau gaada local storage boleh akses
    return null;
}

export function nonAuth() {
    const access_token = localStorage.getItem("access_token");

    // cek jika di localstorage ada access_token maka halaman gaboleh di akses
    if (access_token) {
        //  perpindahan halaman :
        // 1. navigate : jika func dipanggil lewat event (onChange, dsb)
        // 2. redirect : jika func biasa bukan dari on
        return redirect("/")
    }
    // kalau gaada local storage boleh akses
    return null;
}  