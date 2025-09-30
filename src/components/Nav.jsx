import { useState } from 'react';
import { useLocation } from 'react-router-dom';

const Nav = () => {
  const { pathname } = useLocation();

  return (
    <>
      {
        pathname === '/login' ?
          (
            <a href="/">Link to Home Page</a>
          ) : (
            <a href="/login">Link to Other Page</a>
          )
      }
    </>
  )
}

export default Nav;