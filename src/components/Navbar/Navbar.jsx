import React from 'react';
import logo from "../../assets/logo.png"

const Navbar = () => {
    return (
      <div className="navbar flex justify-between items-center bg-white md:px-20 py-4">
        <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {" "}
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />{" "}
          </svg>
        </div>
        <div>
          <a className="btn btn-ghost font-bold md:text-2xl text-[#130B2D]">
            <img src={logo} alt="" />
          </a>
        </div>
        <div className="flex justify-between items-center gap-8">
          <div className="hidden md:block">
            <ul className="flex justify-between items-center gap-8">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">FAQ</a>
              </li>
              <li>
                <a href="">Changelog</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
              <li>
                <a href="">Download</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
          </div>
          <div className="flex justify-between items-center">
            <a href="">
              <button className="btn primary-bg md:px-4 md:py-3 rounded-[6px] md:font-semibold text-white">
                + New Ticket
              </button>
            </a>
          </div>
        </div>
      </div>
    );
};

export default Navbar;