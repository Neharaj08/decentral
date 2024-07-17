import { useState } from "react";
import { ethers } from "ethers";
import "./Display.css";

const Display = ({ contract, account }) => {
  const [data, setData] = useState("");

  // Function to request MetaMask account access
  const requestAccount = async () => {
    if (typeof window.ethereum !== 'undefined') {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
    } else {
      alert("MetaMask is not installed. Please install it to use this app.");
    }
  };

  const getdata = async () => {
    await requestAccount();
    let dataArray;
    const Otheraddress = document.querySelector(".address").value;
    try {
      console.log("Fetching data for address:", Otheraddress || account);
      if (Otheraddress) {
        dataArray = await contract.display(Otheraddress);
      } else {
        dataArray = await contract.display(account);
      }

      console.log("Data Array:", dataArray);

      if (!dataArray) {
        throw new Error("Data array is null or undefined");
      }
    } catch (e) {
      console.error("Error fetching data:", e);
      alert("You don't have access or an error occurred.");
      return;
    }

    try {
      const isEmpty = Object.keys(dataArray).length === 0;

      if (!isEmpty) {
        const str = dataArray.toString();
        const str_array = str.split(",");
        console.log(str);
        console.log(str_array);
        const images = str_array.map((item, i) => (
          <a href={item} key={i} target="_blank" rel="noopener noreferrer">
            <img
              key={i}
              src={`https://gateway.pinata.cloud/ipfs/${item.substring(6)}`}
              alt="new"
              className="image-list"
            />
          </a>
        ));
        setData(images);
      } else {
        alert("No image to display");
      }
    } catch (e) {
      console.error("Error processing data:", e);
      alert("An error occurred while processing data.");
    }
  };

  const sendTransaction = async () => {
    await requestAccount();
    try {
      const tx = await contract.someFunction({
        from: account,
        gasLimit: ethers.utils.hexlify(1000000), // Set an appropriate gas limit
        gasPrice: ethers.utils.parseUnits('10.0', 'gwei'), // Set an appropriate gas price
      });
      console.log("Transaction hash:", tx.hash);
      const receipt = await tx.wait();
      console.log("Transaction confirmed:", receipt);
      alert("Transaction successful!");
    } catch (e) {
      console.error("Error sending transaction:", e);
      alert("Transaction failed: " + e.message);
    }
  };

  return (
    <>
      <div className="image-list">{data}</div>
      <input type="text" placeholder="Enter Address" className="address" />
      <button className="center button" onClick={getdata}>
        Get Data
      </button>
     
    </>
  );
};

export default Display;
