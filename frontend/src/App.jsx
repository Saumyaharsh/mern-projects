import React from "react";
import "./App.css";
import { Box, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Createpage from "../pages/Createpage";
import Navbar from "../components/Navbar";

function App() {
  return (
    <>
      <Box minH={"100vh"} bg={useColorModeValue("white", "gray.900")}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/create" element={<Createpage />} />
        </Routes>
      </Box>
    </>
  );
}

export default App;
