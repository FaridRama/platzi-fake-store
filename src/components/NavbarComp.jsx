import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/logo.png";
import { FcPaid } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Button } from "flowbite-react";
import { AuthContext } from "../contexts/AuthContext";
import { Badge } from "flowbite-react";
import { CartContext } from "../contexts/CartContext";

export default function NavbarComp() {
  const { isLogin, logout } = useContext(AuthContext);
  const {cart} = useContext(CartContext);

  const navigate = useNavigate();
  // handler event click button logout
  function handleClickLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Navbar fluid rounded>
      <Link to="/">
        <NavbarBrand href="https://flowbite-react.com">
          <img
            src={imgLogo}
            className="mr-3 h-6 sm:h-9"
            alt="Flowbite React Logo"
          />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Platzi Fake Store
          </span>
        </NavbarBrand>
      </Link>
      <div className="flex md:order-2">
        <div className="relative">
          <Badge color="failure" className="rounded-full absolute top-0 right-7 ">{cart.length}</Badge>
          <Link to="/cart">
            <FcPaid className="me-2 text-4xl mt-1" />
          </Link>
        </div>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt="User settings"
              img="https://www.hetanews.com/storage/images/00000000/20150915094900-daud.jpg"
              rounded
            />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Bonnie Green</span>
            <span className="block truncate text-sm font-medium">
              name@flowbite.com
            </span>
          </DropdownHeader>
          <Link to="/Dashboard">
            <DropdownItem>Dashboard</DropdownItem>
          </Link>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        {isLogin != null && (
          <Button color="red" className="ms-2" onClick={handleClickLogout}>
            Logout
          </Button>
        )}
        <NavbarToggle />
      </div>
    </Navbar>
  );
}
