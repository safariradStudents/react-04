import "./App.css"
import ContactCard from "./components/contactCard";
import Counter from "./components/counter";
import ProductsCard from "./components/productsCard/productsCard";
import ServerStatus from "./components/serverStatus";


const USER = [
  {
    "gender": "female",
    "name": {
      "title": "Miss",
      "first": "Jennie",
      "last": "Nichols"
    },
    "location": {
      "street": {
        "number": 8929,
        "name": "Valwood Pkwy",
      },
      "city": "Billings",
      "state": "Michigan",
      "country": "United States",
      "postcode": "63104",
      "coordinates": {
        "latitude": "-69.8246",
        "longitude": "134.8719"
      },
      "timezone": {
        "offset": "+9:30",
        "description": "Adelaide, Darwin"
      }
    },
    "email": "jennie.nichols@example.com",
    "login": {
      "uuid": "7a0eed16-9430-4d68-901f-c0d4c1c3bf00",
      "username": "yellowpeacock117",
      "password": "addison",
      "salt": "sld1yGtd",
      "md5": "ab54ac4c0be9480ae8fa5e9e2a5196a3",
      "sha1": "edcf2ce613cbdea349133c52dc2f3b83168dc51b",
      "sha256": "48df5229235ada28389b91e60a935e4f9b73eb4bdb855ef9258a1751f10bdc5d"
    },
    "dob": {
      "date": "1992-03-08T15:13:16.688Z",
      "age": 30
    },
    "registered": {
      "date": "2007-07-09T05:51:59.390Z",
      "age": 14
    },
    "phone": "(272) 790-0888",
    "cell": "(489) 330-2385",
    "id": {
      "name": "SSN",
      "value": "405-88-3636"
    },
    "picture": {
      "large": "https://randomuser.me/api/portraits/men/75.jpg",
      "medium": "https://randomuser.me/api/portraits/med/men/75.jpg",
      "thumbnail": "https://randomuser.me/api/portraits/thumb/men/75.jpg"
    },
    "nat": "US"
  },
  {
    "gender": "male",
    "name": {
      "title": "Mr",
      "first": "Hector",
      "last": "Hale"
    },
    "location": {
      "street": {
        "number": 9783,
        "name": "Strand Road"
      },
      "city": "Athenry",
      "state": "Cavan",
      "country": "Ireland",
      "postcode": 73847,
      "coordinates": {
        "latitude": "3.1551",
        "longitude": "-133.7288"
      },
      "timezone": {
        "offset": "+9:00",
        "description": "Tokyo, Seoul, Osaka, Sapporo, Yakutsk"
      }
    },
    "email": "hector.hale@example.com",
    "login": {
      "uuid": "65efc00b-55a0-4931-8743-07b03be81033",
      "username": "brownduck104",
      "password": "huai",
      "salt": "tvNcKmhG",
      "md5": "ef19ac9043f60dc560ff3981a38bca66",
      "sha1": "2fdd28f3a0111a423e90cf9f2e67bcb1f5973c43",
      "sha256": "bba78fbd2bbcc0f40bf1e24448732eeef8d45377dfbfbf54fbcbf9a6dcc4001a"
    },
    "dob": {
      "date": "1971-11-14T19:46:26.560Z",
      "age": 54
    },
    "registered": {
      "date": "2017-01-17T05:44:11.149Z",
      "age": 8
    },
    "phone": "021-785-0012",
    "cell": "081-886-7884",
    "id": {
      "name": "PPS",
      "value": "3479517T"
    },
    "picture": {
      "large": "https://randomuser.me/api/portraits/men/2.jpg",
      "medium": "https://randomuser.me/api/portraits/med/men/2.jpg",
      "thumbnail": "https://randomuser.me/api/portraits/thumb/men/2.jpg"
    },
    "nat": "IE"
  },
  {
    "gender": "male",
    "name": {
      "title": "Mr",
      "first": "Jimi",
      "last": "Erkkila"
    },
    "location": {
      "street": {
        "number": 3273,
        "name": "Bulevardi"
      },
      "city": "Luumäki",
      "state": "North Karelia",
      "country": "Finland",
      "postcode": 72663,
      "coordinates": {
        "latitude": "-25.3015",
        "longitude": "-44.7451"
      },
      "timezone": {
        "offset": "+4:30",
        "description": "Kabul"
      }
    },
    "email": "jimi.erkkila@example.com",
    "login": {
      "uuid": "50a5075b-5092-490f-93d5-64274ed5a854",
      "username": "ticklishfrog442",
      "password": "carlo",
      "salt": "ucMiMc7u",
      "md5": "80b919078d079f2620fdc9a946b52630",
      "sha1": "0c1a33c19f09954cf44c915cd67ba8797acac743",
      "sha256": "5db9a712a5295acfdfdf8216a338b92dc2d30d70a8dd4f9e9dee5dbbf9f635dc"
    },
    "dob": {
      "date": "1959-03-09T05:30:55.828Z",
      "age": 66
    },
    "registered": {
      "date": "2005-07-14T00:16:47.753Z",
      "age": 20
    },
    "phone": "04-883-653",
    "cell": "042-863-37-91",
    "id": {
      "name": "HETU",
      "value": "NaNNA495undefined"
    },
    "picture": {
      "large": "https://randomuser.me/api/portraits/men/47.jpg",
      "medium": "https://randomuser.me/api/portraits/med/men/47.jpg",
      "thumbnail": "https://randomuser.me/api/portraits/thumb/men/47.jpg"
    },
    "nat": "FI"
  }
]



function App() {
  return (
    <>
      <ServerStatus />
    {/* <Counter /> */}
    </>
  )

  // <div className="cardContainer">
  //   {
  //     USER.map(elem => {
  //       return <ContactCard imgSrc={elem.picture.large} name={`${elem.name.first}
  //   ${elem.name.last}`} gender={elem.gender} age={elem.dob.age} isFavorite={elem.dob.age > 30} />
  //     })
  //   }
  // </div>



    // <div className="cardContainer">

    //   <ProductsCard title="title 01" price={1000} isDiscounted={ true} />
    //   <ProductsCard title="title 02" price={2210} isDiscounted={true} />
    //   <ProductsCard title="title 03" price={1230} isDiscounted={false} />
    //   <ProductsCard title="title 04" price={4230} isDiscounted={true} />
    //   <ProductsCard title="title 05" price={2000} isDiscounted={true} />
    //   <ProductsCard title="title 06" price={5410} isDiscounted={false} />
    //   <ProductsCard title="title 07" price={1000} isDiscounted={false} />
    //   <ProductsCard title="title 08" price={2300} isDiscounted={true} />
    //   <ProductsCard title="title 09" price={1400} isDiscounted={false} />
    // </div>

}
export default App;