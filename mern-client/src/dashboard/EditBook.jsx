import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { Button, Label, Textarea, TextInput } from "flowbite-react"; // Importing Label, Textarea, and TextInput components from flowbite-react
import { useState } from "react"; // Importing useState hook from React


const EditBook = () => {
  const { id } = useParams();
  const {bookTitle,authorName,imageUrl,category,bookDescription,bookPdfUrl}=useLoaderData();


  // Array of book categories
  const bookCategories = [
    "Fiction",
    "Classics",
    "Non-Fiction",
    "Mystery",
    "Programming",
    "Sports",
    "Science Fiction",
    "Fantasy",
    "History",
    "Horror",
    "Bibliography",
    "Autobiography",
    "Self-help",
    "Children",
    "Music",
    "Business",
    "Travel",
    "Religion",
    "Arts and Design",
    "Entertainment",
  ];

  // State to keep track of the selected book category
  const [selectedBookCategory, setSelectedBookCategory] = useState(bookCategories[0]);

  // Handler function to update the selected book category
  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

  // Handling Book submissions
  const handleUpdate = (event) => {
    event.preventDefault(); // Preventing default form submission behavior
    // Perform book submission logic here...
    const form= event.target;

    const bookTitle = form.bookTitle.value;
    const authorName = form.authorName.value;
    const imageUrl = form.imageUrl.value;
    const category = form.categoryName.value;
    const bookDescription = form.bookDescription.value;
    const bookPdfUrl = form.bookPdfUrl.value;

    const bookObj={
      bookTitle,
      authorName,
      imageUrl,
      category,
      bookDescription,
      bookPdfUrl
    };

    // Example submission logic
    //console.log(bookObj);

    // Sending Data to the database
  //   fetch("http://localhost:3000/upload-book",{
  //     method: "POST",
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify(bookObj)
  //   }).then(res => res.json()).then(data =>{
  //     alert("Book uploaded successfully");
  //     form.reset();
  //   })
  // };

  return (
    <div className="px-4 my-12"> {/* Container with padding and margin */}
      <h2 className="mb-8 text-3xl font-bold">Update A Book Data</h2> {/* Page title */}
      <form onSubmit={handleUpdate} className="flex lg:w-[1100px] flex-col flex-wrap gap-4"> {/* Form with flexible layout */}
        
        {/* First Row */}
        <div className="flex gap-8">
          {/* Book Title */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label 
              className="font-bold"
              htmlFor="bookTitle" 
              value="Book Title" /> {/* Label for book title input */}
            </div>
            <TextInput
              id="bookTitle"
              type="text"
              name="bookTitle"
              placeholder="Book Name"
              required
            /> {/* Text input for book title */}
          </div>
          
          {/* Author name */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label 
              className="font-bold"
              htmlFor="authorName" 
              value="Author Name" /> {/* Label for author name input */}
            </div>
            <TextInput
              id="authorName"
              type="text"
              name="authorName"
              placeholder="Author Name"
              required
              defaultValue={bookTitle}
            /> {/* Text input for author name */}
          </div>
        </div>

        {/* Second Row */}
        <div className="flex gap-8">
          {/* Book Image Url */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label
              className="font-bold" 
              htmlFor="imageUrl"
               value="Book Image Url" /> {/* Label for book image URL input */}
            </div>
            <TextInput
              id="imageUrl"
              type="text"
              name="imageUrl"
              placeholder="Image URL"
              required
              defaultValue={imageUrl}
            /> {/* Text input for book image URL */}
          </div>
          
          {/* Category */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label 
              className="font-bold"
              htmlFor="InputState" 
              value="Book Category" /> {/* Label for book category select */}
            </div>
            <select
              id="InputState"
              name="categoryName"
              className="w-full rounded"
              value={selectedBookCategory}
              onChange={handleChangeSelectedValue}
            > {/* Select input for book category */}
              {bookCategories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option> // Mapping over bookCategories array to create select options
              ))}
            </select>
          </div>
        </div>

        {/* Book Description */}
        <div>
          <div className="mb-2 block">
            <Label 
            className="font-bold"
            htmlFor="bookDescription" 
            value="Book Description" /> {/* Label for book description */}
          </div>
          <Textarea
            className="w-full"
            id="bookDescription" 
            name="bookDescription"
            placeholder="Describe your Book" 
            required rows={6} 
          /> {/* Textarea for book description */}
        </div>
        
        {/* Book Pdf Link */}
        <div>
          <div className="mb-2 block">
            <Label
            className="font-bold" 
            htmlFor="bookPdfUrl"
             value="Book PDF URL" /> {/* Label for book PDF URL input */}
          </div>
          <TextInput
            id="bookPdfUrl"
            type="text"
            name="bookPdfUrl"
            placeholder="Book PDF Url"
            required
          /> {/* Text input for book PDF URL */}
        </div>
        <Button type="submit" className="bg-teal-800">Upload Book</Button>
      </form>
    </div>
  );
};
};
export default EditBook;
