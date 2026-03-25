import { useLoaderData, useParams } from "react-router-dom";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import { useState } from "react";

const EditBook = () => {
  const { id } = useParams();
  const { bookTitle, authorName, imageUrl, category, bookDescription, bookPdfUrl } = useLoaderData();

  const bookCategories = [
    "Fiction", "Classics", "Non-Fiction", "Mystery", "Programming", "Science Fiction", 
    "Fantasy", "History", "Horror", "Self-help", "Business", "Children"
  ];

  const [selectedBookCategory, setSelectedBookCategory] = useState(category);

  const handleChangeSelectedValue = (event) => {
    setSelectedBookCategory(event.target.value);
  };

  const handleUpdate = (event) => {
    event.preventDefault();
    const form = event.target;

    const updateBookObj = {
      bookTitle: form.bookTitle.value,
      authorName: form.authorName.value,
      imageUrl: form.imageUrl.value,
      category: form.categoryName.value, // This matches your <select name="categoryName">
      bookDescription: form.bookDescription.value,
      bookPdfUrl: form.bookPdfUrl.value,
    };

    fetch(`http://localhost:3000/book/${id}`, {
      method: "PATCH",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateBookObj)
    })
    .then(res => {
      if (!res.ok) throw new Error("Update failed");
      return res.json();
    })
    .then(data => {
      alert("Book updated successfully!");
    })
    .catch(err => {
      console.error("Update failed:", err);
      alert("Failed to update book. Check the console.");
    });
  };

  return (
    <div className="px-4 my-12"> 
      <h2 className="mb-8 text-3xl font-bold">Update Book Data</h2> 
      <form onSubmit={handleUpdate} className="flex lg:w-[1180px] flex-col flex-wrap gap-4">
        
        <div className="flex gap-8">
          {/* Book Title */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label className="font-bold" htmlFor="bookTitle" value="Book Title" /> 
            </div>
            <TextInput id="bookTitle" name="bookTitle" defaultValue={bookTitle} required /> 
          </div>
          
          {/* Author name */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label className="font-bold" htmlFor="authorName" value="Author Name" /> 
            </div>
            <TextInput id="authorName" name="authorName" defaultValue={authorName} required /> 
          </div>
        </div>

        <div className="flex gap-8">
          {/* Image URL */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label className="font-bold" htmlFor="imageUrl" value="Book Image Url" /> 
            </div>
            <TextInput id="imageUrl" name="imageUrl" defaultValue={imageUrl} required />
          </div>
          
          {/* Category */}
          <div className="lg:w-1/2">
            <div className="mb-2 block">
              <Label className="font-bold" htmlFor="InputState" value="Book Category" />
            </div>
            <select
              id="InputState"
              name="categoryName"
              className="w-full rounded border-gray-300"
              value={selectedBookCategory}
              onChange={handleChangeSelectedValue}
            > 
              {bookCategories.map((option) => (
                <option key={option} value={option}>{option}</option> 
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="mb-2 block">
            <Label className="font-bold" htmlFor="bookDescription" value="Book Description" /> 
          </div>
          <Textarea id="bookDescription" name="bookDescription" defaultValue={bookDescription} required rows={6} /> 
        </div>
        
        {/* PDF Link */}
        <div>
          <div className="mb-2 block">
            <Label className="font-bold" htmlFor="bookPdfUrl" value="Book PDF URL" />
          </div>
          <TextInput id="bookPdfUrl" name="bookPdfUrl" defaultValue={bookPdfUrl} required /> 
        </div>

        <Button type="submit" className="bg-blue-700 mt-5">Update Book</Button>
      </form>
    </div>
  );
};

export default EditBook;