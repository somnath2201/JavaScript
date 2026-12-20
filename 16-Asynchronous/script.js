'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');
const renderError = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
  // countriesContainer.style.opacity = 1;
};

// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
// };

///////////////////////////////////////

const renderCountry = function (data, className = '') {
  const html = `<article class="country ${className}">
          <img class="country__img" src="${data.flag.url_png}" />
          <div class="country__data">
            <h3 class="country__name">${data.names.common}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${+data.population / 1000000}</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
          </div>
        </article>
    `;
  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
};

const getJSON = function (url, errorMsg = 'Something went wrong') {
  return fetch(url, {
    headers: {
      Authorization: 'Bearer YOUR_API_KEY',
    },
  }).then(response => {
    if (!response.ok) throw new Error(`${errorMsg} (${response.status})`);

    return response.json();
  });
};

/*const getCountryAndNeighbour = function (country) {
  const request = new XMLHttpRequest();
  request.open(
    'GET',
    `https://api.restcountries.com/countries/v5?q=${country}`,
  );
  request.setRequestHeader(
    'Authorization',
    'YOUR API_KEY,
  );
  request.send();
  request.addEventListener('load', function () {
    const cData = JSON.parse(this.responseText);
    const data = cData.data.objects.find(
      data => data.names.common.toLowerCase() === country,
    );
    // console.log(data);

    //Rendering the main country
    renderCountry(data); // data = country passed in getCountryData

    //Rendering neighbouring country +++++++++++++
    const nCountry = data.borders?.[0];
    if (!nCountry) return;
    //AJAX call country 2
    const request2 = new XMLHttpRequest();
    request2.open(
      'GET',
      `https://api.restcountries.com/countries/v5?q=${nCountry}`,
    );
    request2.setRequestHeader(
      'Authorization',
      'YOUR API KEY',
    );
    request2.send();
    request2.addEventListener('load', function () {
      const nData = JSON.parse(this.responseText);
      const neighbour = nData.data.objects.find(
        data => data.codes.alpha_3 === nCountry,
      );
      // console.log(neighbour);
      renderCountry(neighbour, 'neighbour');
    });
  });
};

getCountryAndNeighbour('india'); */

//callback hell > callback inside an callback

// setTimeout(() => {
//   console.log('Callback hell');
//   setTimeout(() => {
//     console.log('Callback hell');
//     setTimeout(() => {
//       console.log('Callback hell');
//       setTimeout(() => {
//         console.log('Callback hell');
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);

//Promises > escaping callback hell
// const request = fetch(
//   `https://api.restcountries.com/countries/v5?q=$portugal`,
//   {
//     headers: {
//       Authorization: 'Bearer YOUR_API_KEY',
//     },
//   },
// );

/* 
let nCountry;
const getCountryData = function (country) {
  fetch(`https://api.restcountries.com/countries/v5?q=${country}`, {
    headers: {
      Authorization: 'Bearer YOUR_API_KEY',
    },
  })
    .then(response => {
      console.log(response);

      if (!response.ok) throw new Error(`Country not found ${response.status}`);
      return response.json();
    })
    .then(d => {
      const data = d.data.objects.find(
        data => data.names.common.toLowerCase() === country,
      );
      //rendering main country
      renderCountry(data);

      //rendering neighbour
      nCountry = data.borders[0];
      // console.log(nnCountry);

      if (!nCountry) throw new Error('No neigbour found');

      return fetch(`https://api.restcountries.com/countries/v5?q=${nCountry}`, {
        headers: {
          Authorization: 'Bearer YOUR_API_KEY',
        },
      });
    })
    .then(response => {
      if (!response.ok) throw new Error(`Country not found ${response.status}`);

      return response.json();
    })
    .then(data => {
      const neighbour = data.data.objects.find(
        data => data.codes.alpha_3 === nCountry,
      );
      renderCountry(neighbour, 'neighbour');
    })
    .catch(err => {
      console.error(`${err}💥💥`);
      renderError(`Something went wrong💥💥${err.message}. Try again`);
    })
    .finally(() => {
      countriesContainer.style.opacity = 1;
    });
};

btn.addEventListener('click', function () {
  getCountryData('india');
});
getCountryData('india');
*/

///////////////////////////////////////////////////////////

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

// Coding Challenge #1

/* 
In this challenge you will build a function 'whereAmI' which renders a country ONLY based on GPS coordinates. For that, you will use a second API to geocode coordinates.

Here are your tasks:

PART 1
1. Create a function 'whereAmI' which takes as inputs a latitude value (lat) and a longitude value (lng) (these are GPS coordinates, examples are below).
2. Do 'reverse geocoding' of the provided coordinates. Reverse geocoding means to convert coordinates to a meaningful location, like a city and country name. Use this API to do reverse geocoding: https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}.
The AJAX call will be done to a URL with this format: https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=52.508&longitude=13.381. Use the fetch API and promises to get the data. Do NOT use the getJSON function we created, that is cheating 😉
3. Once you have the data, take a look at it in the console to see all the attributes that you recieved about the provided location. Then, using this data, log a messsage like this to the console: 'You are in Berlin, Germany'
4. Chain a .catch method to the end of the promise chain and log errors to the console
5. This API allows you to make only 3 requests per second. If you reload fast, you will get this error with code 403. This is an error with the request. Remember, fetch() does NOT reject the promise in this case. So create an error to reject the promise yourself, with a meaningful error message.

PART 2
6. Now it's time to use the received data to render a country. So take the relevant attribute from the geocoding API result, and plug it into the countries API that we have been using.
7. Render the country and catch any errors, just like we have done in the last lecture (you can even copy this code, no need to type the same code)

TEST COORDINATES 1: 52.508, 13.381 (Latitude, Longitude)
TEST COORDINATES 2: 19.037, 72.873
TEST COORDINATES 2: -33.933, 18.474

GOOD LUCK 😀


const whereAmI = function (lat, lng) {
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
  )
    .then(response => {
      if (!response.ok)
        throw new Error(`Problem with geocoding ${response.status}`);
      return response.json();
    })
    .then(data => {
      console.log(data);

      console.log(`You are in ${data.city}, ${data.countryName}`);

      return fetch(
        `https://api.restcountries.com/countries/v5?q=${data.countryName}`,
        {
          headers: {
            Authorization: 'Bearer YOUR_API_KEY',
          },
        },
      );
    })
    .then(response => {
      if (!response.ok)
        throw new Error(`Country not found (${response.status})`);
      console.log(response);
      return response.json();
    })
    .then(data => {
      console.log(data);
      renderCountry(data.data.objects[0]);
    })
    .catch(err => console.error(`${err.message}💥💥`))
    .finally(inf => console.log(`Thanks for participating`));
};
whereAmI(52.508, 13.381);
whereAmI(19.037, 72.873);
whereAmI(-33.933, 18.474);
console.log(`Test start`);
setTimeout(() => console.log(`0 sec timer`), 0);

Promise.resolve(`Resolved Promise 1`).then(res => console.log(res));
Promise.resolve(`Resolved Promise 2`).then(res => {
  for (let i = 0; i < 1000; i++) {}
  console.log(res);
});
console.log('Test end');



//Creating promise

const lotteryPromise = new Promise(function (resolve, reject) {
  console.log('**** Lottery draw is happening******* ');
  setTimeout(function () {
    if (Math.random() >= 0.5) {
      resolve('You win :))');
    } else {
      reject(new Error('Better try next time:('));
    }
  }, 2000);
});

lotteryPromise.then(res => console.log(res)).catch(err => console.error(err));

//Promisifying setTimeout
const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

wait(2)
.then(() => {
  console.log(`I waited for 1 seconds`);
  return wait(1);
})
.then(() => {
  console.log('I waited for 1 second');
  return wait(1);
})
.then(() => {
  console.log('I waited for 1 second');
  return wait(1);
})
.then(() => {
  console.log('I waited for 1 second');
  return wait(1);
});

//
Promise.resolve('abc').then(x => console.log(x));
Promise.reject(new Error('xyz')).catch(res => console.error(res));


console.log('getting position');

//callback based API to pormisify API

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
    //callback based api, non-blocking, runs in geolocation environment
  });
};

getPosition()
  .then(pos => console.log(pos))
  .catch(err => console.error(err));

const whereAmI = function () {
  getPosition()
    .then(pos => {
      console.log(pos);
      const { latitude: lat, longitude: lng } = pos.coords;
      return fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
      );
    })

    .then(response => {
      if (!response.ok)
        throw new Error(`Problem with geocoding ${response.status}`);
      return response.json();
    })
    .then(data => {
      console.log(data);

      console.log(`You are in ${data.city}, ${data.countryName}`);

      return fetch(
        `https://api.restcountries.com/countries/v5?q=${data.countryName}`,
        {
          headers: {
            Authorization:'Bearer YOUR_API_KEY',
          },
        },
      );
    })
    .then(response => {
      if (!response.ok)
        throw new Error(`Country not found (${response.status})`);
      console.log(response);
      return response.json();
    })
    .then(data => {
      console.log(data);
      renderCountry(data.data.objects[0]);
    })
    .catch(err => console.error(`${err.message}💥💥`))
    .finally(inf => console.log(`Thanks for participating`));
};
// whereAmI(52.508, 13.381);

btn.addEventListener('click', whereAmI);

// Coding Challenge #2
*/
/* 
Build the image loading functionality that I just showed you on the screen.

Tasks are not super-descriptive this time, so that you can figure out some stuff on your own. Pretend you're working on your own 😉

PART 1
1. Create a function 'createImage' which receives imgPath as an input. This function returns a promise which creates a new image (use document.createElement('img')) and sets the .src attribute to the provided image path. When the image is done loading, append it to the DOM element with the 'images' class, and resolve the promise. The fulfilled value should be the image element itself. In case there is an error loading the image ('error' event), reject the promise.

If this part is too tricky for you, just watch the first part of the solution.

PART 2
2. Comsume the promise using .then and also add an error handler;
3. After the image has loaded, pause execution for 2 seconds using the wait function we created earlier;
4. After the 2 seconds have passed, hide the current image (set display to 'none'), and load a second image (HINT: Use the image element returned by the createImage promise to hide the current image. You will need a global variable for that 😉);
5. After the second image has loaded, pause execution for 2 seconds again;
6. After the 2 seconds have passed, hide the current image.

TEST DATA: Images in the img folder. Test the error handler by passing a wrong image path. Set the network speed to 'Fast 3G' in the dev tools Network tab, otherwise images load too fast.

GOOD LUCK 😀

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

const imgContainer = document.querySelector('.images');

//creating a promise
const createImage = function (imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;
    
    img.addEventListener('load', function () {
      imgContainer.append(img);
      resolve(img);
    });
    
    img.addEventListener('error', function () {
      reject(new Error('Image not found'));
    });
  });
};

//Consuming a promise
let currentImage;
createImage('img/img-1.jpg')
.then(img => {
  currentImage = img;
  console.log('Image 1 loaded');
  return wait(2);
})
.then(() => {
  currentImage.style.display = 'none';
  return createImage('img/img-2.jpg');
})
.then(img => {
  currentImage = img;
  console.log('Image 2 loaded');
  return wait(2);
})
.then(() => {
  currentImage.style.display = 'none';
})
.catch(err => console.error(err));



const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const whereAmI = async function () {
  //Gelocation
  try {
    const pos = await getPosition();

    const { latitude: lat, longitude: lng } = pos.coords;

    //Reverse geocoding
    const resGeo = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
    );

    if (!resGeo.ok) throw new Error('Problem getting location data');

    const dataGeo = await resGeo.json();

    // console.log(dataGeo);

    //Country data
    const res = await fetch(
      `https://api.restcountries.com/countries/v5?q=${dataGeo.countryCode}`,
      {
        headers: {
          Authorization: 'Bearer YOUR_API_KEY',
        },
      },
    );

    if (!res.ok) throw new Error('Problem getting location data');

    // console.log(res);
    const data = await res.json();
    // console.log(data);
    renderCountry(data.data.objects[0]);

    return `You are in ${dataGeo.city}, ${dataGeo.countryName}`;
  } catch (err) {
    console.log(err);
    renderError(`Something went wrong💥 ${err.message}`);
    throw err;
  }
};

console.log('1.Will get location');
console.log('Finised getting location');

// try {
//   let u = 1;
//   const x = 3;
//   u = 4;
// } catch (err) {
//   alert(err.message);
// }

(async function () {
  try {
    const city = await whereAmI();
    console.log(`2.${city}`);
  } catch (err) {
    console.error(`2.${err.message}`);
  }
  console.log(`Finished getting location`);
})();



const getThreeCountries = async function (c1, c2, c3) {
  try {
    const data = await Promise.all([
      getJSON(`https://api.restcountries.com/countries/v5?q=${c1}`),
      getJSON(`https://api.restcountries.com/countries/v5?q=${c2}`),
      getJSON(`https://api.restcountries.com/countries/v5?q=${c3}`),
    ]);

    console.log(data.map(d => d.data.objects[0].capitals[0].name));
  } catch (err) {
    console.error(err);
  }
};

getThreeCountries('portugal', 'canada', 'tanzania');
//Promise.race

(async function () {
  const res = await Promise.race([
    getJSON(`https://api.restcountries.com/countries/v5?q=italy`),
    getJSON(`https://api.restcountries.com/countries/v5?q=mexico`),
    getJSON(`https://api.restcountries.com/countries/v5?q=egypt`),
  ]);
  
  console.log(res.data.objects[0].names.common);
})();

const timeout = function (sec) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long`));
    }, sec * 1000);
  });
};

Promise.race([
  getJSON(`https://api.restcountries.com/countries/v5?q=tanzania`),
  timeout(0.6),
])
.then(res => console.log(res.data.objects[0].names.common))
.catch(err => console.error(err));

//Promise.allSettled > returns all results

Promise.allSettled([
  Promise.resolve('Success'),
  Promise.resolve('Error'),
  Promise.resolve('Another Success'),
]).then(res => console.log(res));

// Promise.all([
  //   Promise.resolve('Success'),
  //   Promise.reject('Error'),
  //   Promise.resolve('Another Success'),
  // ]).then(res => console.log(res));
  
  //Promise.any
  
  Promise.any([
    Promise.resolve('Success'),
    Promise.resolve('Error'),
    Promise.resolve('Another Success'),
  ]).then(res => console.log(res));
  
  
  */

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

const imgContainer = document.querySelector('.images');

//creating a promise
const createImage = function (imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;

    img.addEventListener('load', function () {
      imgContainer.append(img);
      resolve(img);
    });

    img.addEventListener('error', function () {
      reject(new Error('Image not found'));
    });
  });
};
//Consuming a promise
//Using async await

let currentImage;

const loadNPause = async function () {
  try {
    //Load image 1
    let img = await createImage('img/img-1.jpg');
    console.log(`Img 1 loaded`);
    await wait(2);
    img.style.display = 'none';

    //Load image 2
    img = await createImage('img/img-2.jpg');
    console.log(`Img 2 loaded`);
    await wait(2);
    img.style.display = 'none';
  } catch (err) {
    console.error(`Error loading images`);
  }
};
// loadNPause();

//PART 2

const loadAll = async function (imgArr) {
  try {
    const imgs = imgArr.map(async img => await createImage(img));
    console.log(imgs);

    const imgsEl = await Promise.all(imgs);
    console.log(imgsEl);

    imgsEl.forEach(img => {
      img.classList.add('parallel');
    });
  } catch (err) {
    console.error(err);
  }
};
loadAll(['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']);
///////////////////////////
/* 
createImage('img/img-1.jpg')
  .then(img => {
    currentImage = img;
    console.log('Image 1 loaded');
    return wait(2);
  })
  .then(() => {
    currentImage.style.display = 'none';
    return createImage('img/img-2.jpg');
  })
  .then(img => {
    currentImage = img;
    console.log('Image 2 loaded');
    return wait(2);
  })
  .then(() => {
    currentImage.style.display = 'none';
  })
  .catch(err => console.error(err));

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const whereAmI = async function () {
  //Gelocation
  try {
    const pos = await getPosition();

    const { latitude: lat, longitude: lng } = pos.coords;

    //Reverse geocoding
    const resGeo = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
    );

    if (!resGeo.ok) throw new Error('Problem getting location data');

    const dataGeo = await resGeo.json();

    // console.log(dataGeo);

    //Country data
    const res = await fetch(
      `https://api.restcountries.com/countries/v5?q=${dataGeo.countryCode}`,
      {
        headers: {
          Authorization: 'Bearer YOUR_API_KEY',
        },
      },
    );

    if (!res.ok) throw new Error('Problem getting location data');

    // console.log(res);
    const data = await res.json();
    // console.log(data);
    renderCountry(data.data.objects[0]);

    return `You are in ${dataGeo.city}, ${dataGeo.countryName}`;
  } catch (err) {
    console.log(err);
    renderError(`Something went wrong💥 ${err.message}`);
    throw err;
  }
};

console.log('1.Will get location');
console.log('Finised getting location');

// try {
//   let u = 1;
//   const x = 3;
//   u = 4;
// } catch (err) {
//   alert(err.message);
// }
*/
