var websiteName = document.getElementById("bookmarkName");
var websiteUrl = document.getElementById("webUrl");

var websiteList = [];

if (localStorage.getItem("website") != null) {
  websiteList = JSON.parse(localStorage.getItem("website"));
  displayItems();
}

function addWebsite() {
  if (validateInputs(websiteName) && validateInputs(websiteUrl)) {
    var website = {
      name: websiteName.value,
      url: websiteUrl.value,
    };
    websiteList.push(website);
    localStorage.setItem("website", JSON.stringify(websiteList));
    clearForm();
    displayItems();
    console.log(websiteList);
  } else {
    Swal.fire({
      html: `
 <div class="my-popup ">
      <div class="popup-header mb-2">
        <i class="fa-solid fa-circle fs-5 red-ico"></i><i class="fa-solid fa-circle mx-1 fs-5 yellow-ico"></i><i class="fa-solid fa-circle fs-5 green-ico"></i>
      </div>
      <div class="popup-body">
      <p class="my-3 ">Site Name or Url is not valid, Please follow the rules below :</p>
      <div class="list">
      <ul class="list-unstyled">
        <li class="my-2"><i class="fa-regular fa-circle-right red-arrow"></i> Site name must contain at least 3 characters</li>
        <li><i class="fa-regular fa-circle-right red-arrow"></i> Site URL must be a valid one</li>
      </ul>
       </div>
      </div>
  </div>
 `,
   showCloseButton: true,
   allowEscapeKey:true,
   allowOutsideClick:true,
   showConfirmButton:false,
    });
  }
}

function clearForm() {
  websiteName.value = null;
  websiteUrl.value = null;
  websiteName.classList.remove("is-valid");
  websiteUrl.classList.remove("is-valid");
}

function displayItems() {
  var container = "";
  for (var i = 0; i < websiteList.length; i++) {
    container += ` 
     <tr >
          <td class=" py-3">
          ${i + 1}
          </td>
          <td>
            ${websiteList[i].name}
          </td>
          <td>
            <button class="btn-clr border-0 py-2 px-3 rounded-2 text-white"><i class="fa-solid fa-eye"></i> <a href="${
              websiteList[i].url
            } " target="__blank" class="text-decoration-none text-white">Visit</a>
 </button>
            </td>
            <td>
            <button onclick="deleteItem(${i})" class="btn-clr-red border-0 py-2 px-3 rounded-2 text-white"> <i class="fa-solid fa-trash-can"></i>Delete</button>
          </td>
        
      </tr>
    
    `;
  }
  document.getElementById("webdata").innerHTML = container;
}

function deleteItem(deletedItemIndex) {
  websiteList.splice(deletedItemIndex, 1);
  displayItems();
  localStorage.setItem("website", JSON.stringify(websiteList));
}

function validateInputs(element) {
  var regex = {
    bookmarkName: /^[\w]{3,}$/,
    webUrl: /^(https?:\/\/)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\S*)?$/,
  };
  if (regex[element.id].test(element.value)) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
  }
}
