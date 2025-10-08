// import React, { useEffect, useState } from "react";

import { Suspense } from "react";
import Book from "./Book";

const Books = ({ data }) => {
  //   const [allBooks, setAllBooks] = useState([]);
  //   useEffect(() => {
  //     fetch("/booksData.json").then((res) =>
  //       res.json().then((data) => setAllBooks(data))
  //     );
  //   }, []);
  //   console.log(allBooks);
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
          {data.map((singleBook) => (
            <Book key={singleBook.bookId} singleBook={singleBook}></Book>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
