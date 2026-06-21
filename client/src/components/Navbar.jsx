import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

import { Link, useLocation } from "react-router-dom";

export function Nav() {
  const location = useLocation();

  return (
    <Navbar
      fluid
      rounded
      className="!bg-black border-b border-gray-800 shadow-md sticky top-0 z-50"
    >
      <Link to="/">
        <NavbarBrand>
          <img
            src="/favicon.svg"
            className="mr-3 h-6 sm:h-9"
            alt="Khutbah AI Logo"
          />
          <span className="self-center whitespace-nowrap text-xl font-bold text-white">
            Khutbah-AI
          </span>
        </NavbarBrand>
      </Link>

      <div className="flex md:order-2">
        <Button color="white" className="bg-white">
          Get Started
        </Button>

        <NavbarToggle />
      </div>

      <NavbarCollapse>
        {/* <NavbarLink
          as={Link}
          to="/"
          active={location.pathname === "/"}
          className={
            location.pathname === "/"
              ? "font-semibold !text-white"
              : "text-gray-600 !hover:text-white"
          }
        >
          Home
        </NavbarLink> */}
        <NavbarLink
          as={Link}
          to="/"
          active={location.pathname === "/"}
          theme={{
            active: {
              on: "font-semibold !text-white bg-transparent",
              off: "text-gray-300 hover:!text-white hover:bg-transparent"
            }
          }}
        >
          Home
        </NavbarLink>

        <NavbarLink
          as={Link}
          to="/upload-audio"
          active={location.pathname === "/upload-audio"}
          theme={{
            active: {
              on: "font-semibold !text-white bg-transparent",
              off: "text-gray-300 hover:!text-white hover:bg-transparent"
            }
          }}
        >
          Upload Khutbah
        </NavbarLink>

        <NavbarLink
          as={Link}
          to="/khutbahs"
          active={location.pathname === "/khutbahs"}
          theme={{
            active: {
              on: "font-semibold !text-white bg-transparent",
              off: "text-gray-300 hover:!text-white hover:bg-transparent"
            }
          }}
        >
          All Khutbahs
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}