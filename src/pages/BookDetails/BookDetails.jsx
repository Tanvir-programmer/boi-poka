import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";
const BookDetails = () => {
  const { id } = useParams();
  const bookid = parseInt(id);
  const data = useLoaderData();

  const singleBook = data.find((book) => book.bookId === bookid);
  const { bookName, image } = singleBook;
  const handleMarkAsRead = () => {
    addToStoredDB(id);
  };
  return (
    <div className="w-2/3 mx-auto my-8">
      <img className="w-48" src={image} alt="" />
      <h1>{bookName}</h1>
      <button
        className="btn btn-accent m-2"
        onClick={() => handleMarkAsRead(id)}
      >
        Read
      </button>
      <button className="btn btn-info m-2">Wishlist</button>
    </div>
  );
};

export default BookDetails;
