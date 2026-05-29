const cl = console.log;

const blogCard = document.getElementById("blogCard");
const blogTitle = document.getElementById("blogTitle");
const inputContent = document.getElementById("inputContent");
const contentArea = document.getElementById("contentArea");

let blogArr = [];

function onEventhandaler(eve) {
  eve.preventDefault();
  let newObj = {
    title: blogTitle.value,
    content: inputContent.value,
  };
  fetchData(newObj)
    .then((res) => {
      templating(blogArr);
    })
    .catch((rej) => {
      cl(rej);
    });
}

function fetchData(ele) {
  return new Promise((resolve, reject) => {
    let success = Math.random() > 0.5;
    if (success) {
      blogArr.push(ele);
      let res = "data fetch successfuly";
      resolve(res);
    } else {
      let rej = "Something went wrong.";
      reject(rej);
    }
  });
}

function templating(tem) {
  let result = "";
  tem.forEach((ele) => {
    result += `<div class="ol-md-6">
          <div class="card ml-2">
            <div class="card-body ">
              <div class="">
                <div class="">${ele.title}</div>
                <p class="m-2">${ele.content}</p>
              </div>
            </div>
          </div>
        </div>`;
  });

  contentArea.innerHTML = result;
}

blogCard.addEventListener("submit", onEventhandaler);
