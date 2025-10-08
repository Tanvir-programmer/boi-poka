import js from "@eslint/js";

const getStoredBook = () => {
  const storBookSTR = localStorage.getItem("book-list");
  if (storBookSTR) {
    const storeBookData = JSON.parse(storBookSTR);
    return storeBookData;
  } else {
    return [];
  }
};
const addToStoredDB = (id) => {
  const storeBookData = getStoredBook();
  if (storeBookData.includes(id)) {
    alert("You have already added this book");
    return;
  } else {
    storeBookData.push(id);
    const data = JSON.stringify(storeBookData);
    localStorage.setItem("book-list", JSON.stringify(storeBookData));
  }
};
export { addToStoredDB };
