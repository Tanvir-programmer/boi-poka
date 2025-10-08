import React from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";
const Book = ({ singleBook }) => {
  console.log(singleBook);
  const {
    bookName,
    image,
    rating,
    category,
    tags,
    yearOfPublishing,
    publisher,
    bookId,
  } = singleBook;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 lg:w-full shadow-sm border p-2 mx-auto w-3/4">
        <figure className="bg-gray-100 p-4 w-2/3 mx-auto">
          <img src={image} className="h-[166px]" alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-center gap-8">
            {tags.map((tag) => (
              <button className="">{tag}</button>
            ))}
          </div>
          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>{publisher}</p>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">
              <FaStarHalfAlt /> {rating}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
