import "./item-manager-app.css";

import { useState, useRef } from "react";

import deleteLogo from "../assets/delete.svg";
import stationaryLogo from "../assets/ink_pen.svg";
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);
  const categoryRef = useRef(null);
  const priceRef = useRef(null);

  const CATEGORIES = ["Stationary", "Kitchenware", "Appliance"];

  function handleAddItem() {
    const name = itemName.current.value.trim();
    const category = categoryRef.current.value;
    const price = Number(priceRef.current.value);

    // Validation
    if (name === "") {
      setErrorMsg("Item name must not be empty");
      return;
    }

    const duplicated = items.some(
      (it) => it.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicated) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    if (category === "") {
      setErrorMsg("Please select a category");
      return;
    }

    if (isNaN(price) || price < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    setErrorMsg("");

    const nextId =
      items.length === 0 ? 1 : Math.max(...items.map((it) => it.id)) + 1;

    const newItem = {
      id: nextId,
      name,
      category,
      price,
    };

    setItems([...items, newItem]);

    // reset inputs
    itemName.current.value = "";
    categoryRef.current.value = "";
    priceRef.current.value = "0";
  }

  function handleDelete(id) {
    setItems(items.filter((it) => it.id !== id));
  }

  function getCategoryIcon(category) {
    if (category === "Stationary") return stationaryLogo;
    if (category === "Kitchenware") return kitchenwareLogo;
    if (category === "Appliance") return applianceLogo;
    return null;
  }

  return (
    <>
      <div id="h1">Item Management</div>

      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {/* ITEMS */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img
                    src={getCategoryIcon(item.category)}
                    alt={item.category}
                    title={item.category}
                    height="18"
                  />
                </td>
                <td>{item.price.toFixed(2)}</td>
                <td>
                  <img
                    src={deleteLogo}
                    alt="delete"
                    className="delete-icon"
                    onClick={() => handleDelete(item.id)}
                  />
                </td>
              </tr>
            ))}

            {/* FORM ROW */}
            <tr>
              <td></td>
              <td>
                <input ref={itemName} />
              </td>
              <td>
                <select ref={categoryRef}>
                  <option value=""></option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <input type="number" ref={priceRef} defaultValue="0" />
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div id="error-message">
        {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
      </div>
    </>
  );
}

export default ItemManager;
