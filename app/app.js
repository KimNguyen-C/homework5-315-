import{ changePage } from "../model/model.js";


function initListener() {
  $("nav a").on("click", function(e) {
    e.preventDefault();
    let btnID = e.currentTarget.id;
    // Only call if changePage is defined
    if (typeof changePage === "function") {
      changePage(btnID);
    }
  });
}

// function initBooks() {
//   $.getJSON("data/data.json")
//     .done((data) => {
//       console.log("Data loaded:", data.Books);

//       $.each(data.Books, (index, book) => {
//         let bookHTML = `
//           <div class="book">
//             <div class="book-img">
//               <img src="${book.cover_image}" />
//             </div>
//             <div class="book-info">
//               <p>${book.desc}</p>
//               <h3>${book.price}</h3>
//               <button id="${book.id}" class="add-to-cart">Add to Cart</button>
//             </div>
//           </div>`;
//         $(".books").append(bookHTML);
//       });
//     })
//     .fail((jqxhr, textStatus, error) => {
//       const err = textStatus + ", " + error;
//       console.log("Request Failed: " + err);
//     });
// }

$(document).ready(function() {
  initListener();
//   initBooks();
});