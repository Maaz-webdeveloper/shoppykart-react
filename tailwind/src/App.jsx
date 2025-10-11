// import React from "react";

// function App() {
//   return (
//     <div>
//       {/* First Card */}
//       <div className="bg-black h-screen place-content-center grid ">
//         <div className="max-w-sm p-6 bg-white rounded-xl shadow-lg">
//           <div className="flex justify-center">
//             <img
//               className="w-20 h-20 rounded-full"
//               src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d"
//               alt="profile"
//             />
//           </div>
//           <div className="text-center text-black text-2xl font-medium mt-4">
//             Tailwind CSS
//             <p className="text-slate-500">By Maaz</p>
//           </div>
//         </div>
//         <div className="mt-6">
//           <div className="max-w-sm mx-auto bg-white rounded-xl overflow-hidden md:max-w-2xl">
//             <div className="md:flex">
//               <div>
//                 <img
//                   className="h-48 w-full object-cover md:h-full md:w-48   "
//                   src="https://images.pexels.com/photos/18264716/pexels-photo-18264716.jpeg"
//                   alt=""
//                 />
//               </div>
//               <div className="p-8">
//                 <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
//                   An awesome card
//                 </div>
//                 <a
//                   className="block mt-1 text-lg font-medium text-black hover:text-blue-700"
//                   href="#"
//                 >
//                   Tailwind Css is amazing once you understand the poewer of it
//                 </a>
//                 <p className="mt-2 text-slate-500">
//                   Lorem ipsum dolor nostrum dolor
//                   <span className="bg-yellow-500 p-[2px] px-[14px]">power</span>{" "}
//                   voluptas quaerat?
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import React from "react";

function App() {
  return (
    <div className="bg-black h-screen">
      {/* navbar section start here */}
      <nav className="w-full h-17 bg-indigo-200 flex justify-between px-5 md:px-4 items-center">
        <div className="text-3xl text-indigo-700 font-bold">Pw skills</div>
        <ul className="md:flex hidden font-semibold">
          <li className="mx-[15px] cursor-pointer font-bold text-[20px]">
            Home
          </li>
          <li className="mx-[15px] cursor-pointer font-bold text-[20px]">
            About
          </li>
          <li className="mx-[15px] cursor-pointer font-bold text-[20px]">
            Contact
          </li>
        </ul>
        <div className="hidden md:block px-3 py-3 bg-indigo-700 text-white rounded font-bold cursor-pointer">
          Login/Signup
        </div>
        <div className="md:hidden">
          <a className="text-4xl" href="#">
            &#8801;
          </a>
        </div>
      </nav>
      {/* navbar section end here  */}

      {/* image section start here */}
      <header className="w-full h-auto">
        <img
          className="w-full hidden md:block"
          src="https://static.pw.live/5eb393ee95fab7468a79d189/GLOBAL_CMS/0c3b21ac-3c19-4fd0-b49b-dcdd0ce03e1c.webp"
          alt=""
        />
        <img
          className="w-full md:hidden"
          src="https://blog.pwskills.com/wp-content/uploads/2023/05/Untitled-1-3.png"
          alt=""
        />
      </header>
      {/* img section end here */}

      {/* Our students section start here */}
      <div className="h-auto w-full flex flex-wrap items-center justify-center text-center p-10 bg-black">
        <div className="w-full h-auto flex flex-wrap flex-col items-center">
          <p className="text-indigo-800 font-bold text-3xl md:text-4xl text-center">
            "Pure Hardwork, No Shortcuts!"
          </p>
          <div className="w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-12"></div>
        </div>
      </div>
      <div className="w-full flex flex-wrap justify-evenly bg-black">
        <div className="w-64 flex flex-col items-center mb-12">
          <img
            className="w-40 h-40 rounded-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt7M6yIgZ3xXNhDXC46HC5xS7LB5tbcb3oog&s"
            alt=""
          />
          <p className="text-3xl font-bold text-white">600+</p>
          <p className="text-2xl font-bold text-gray-500">Different cources</p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12">
          <img
            className="w-40 h-40 rounded-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGSFNyAODQVHR7kBhifvs7oGTQXkepLLtzpA&s"
            alt=""
          />
          <p className="text-3xl font-bold text-white">700,000+</p>
          <p className="text-2xl font-bold text-gray-500">Different cources</p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12">
          <img
            className="w-40 h-40 rounded-full"
            src="https://static.vecteezy.com/system/resources/thumbnails/050/516/089/small_2x/student-id-card-template-design-perfect-for-university-school-college-training-center-course-staff-or-event-purposes-this-design-features-a-professional-layout-with-customizable-fields-pvc-vector.jpg "
            alt=""
          />
          <p className="text-3xl font-bold text-white">10,000+</p>
          <p className="text-2xl font-bold text-gray-500">Different cources</p>
        </div>
      </div>
      {/* Our students section ends here */}

      {/* Our Product section */}
      <div className="h-auto w-full flex flex-wrap items-center justify-center text-center p-10 bg-black">
        <div className="w-full h-auto flex flex-wrap flex-col items-center">
          <p className="text-indigo-800 font-bold text-3xl md:text-4xl text-center">
            Our Products
          </p>
          <div className="w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-12"></div>
        </div>
      </div>
      <div className="w-[100%] h-auto flex flex-wrap justify-around bg-black">
        <div className="w-64 flex flex-col items-center mb-12 p-2 border-white border-2 rounded-xl">
          <img
            className="rounded-full w-40 h-40"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt7M6yIgZ3xXNhDXC46HC5xS7LB5tbcb3oog&s"
            alt=""
          />
          <p className="text-3xl font-bold text-white border-b-2 border-gray-500">
            PW skills Lab
          </p>
          <p className="text-xl font-bold text-gray-500 text-center">
            Supercharge your project development with our robust lab.
          </p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12 p-2">
          <img
            className="rounded-full w-40 h-40"
            src="https://play-lh.googleusercontent.com/7y6gd1TKP4skySj-zI3KUs9uw9bpC99EOQNKa6BefSUHzzesFpIex3pDXWCCDTYywLM"
            alt=""
          />
          <p className="text-3xl font-bold text-white  border-b-2 border-gray-500 ">
            Job Portal
          </p>
          <p className="text-xl font-bold text-gray-500 text-center">
            Supercharge your project development with our robust lab.
          </p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12 p-2">
          <img
            className="rounded-full w-40 h-40"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScmuQK5Z6r6AzdOhyyfKHhKBpykmyeP-Rn5A&s"
            alt=""
          />
          <p className="text-3xl font-bold text-white  border-b-2 border-gray-500">
            Experience{" "}
          </p>
          <p className="text-xl font-bold text-gray-500 text-center">
            Supercharge your project development with our robust lab.
          </p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12 p-2">
          <img
            className="rounded-full w-40 h-40"
            src="https://media.istockphoto.com/id/1399198152/vector/affiliate-marketing-icon-simple-line-element-affiliate-marketing-symbol-for-templates-web.jpg?s=612x612&w=0&k=20&c=cPBCJaELFgJY_62ia6H4qSvPdTN9MxTmL9AbFyd05GE="
            alt=""
          />
          <p className="text-3xl font-bold text-white  border-b-2 border-gray-500">
            Affiliate
          </p>
          <p className="text-xl font-bold text-gray-500 text-center">
            Supercharge your project development with our robust lab.
          </p>
        </div>
        <div className="w-64 flex flex-col items-center mb-12 p-2">
          <img
            className="rounded-full w-40 h-40"
            src="https://solarpowerkevin.wordpress.com/wp-content/uploads/2015/08/aylus_individual_hall_of_fame_medal_1000x1000.png"
            alt=""
          />
          <p className="text-3xl font-bold text-white  border-b-2 border-gray-500">
            Hall of Fame
          </p>
          <p className="text-xl font-bold text-gray-500 text-center">
            Supercharge your project development with our robust lab.
          </p>
        </div>
      </div>
      {/* our product section ends here */}

      {/* our footer starts here  */}
      <footer className="w-full h-65 bg-gray-900 px-4 text-white pt-8 flex flex-col md:flex-row flex-wrap justify-between md:px-12">
        <div>
          <img
            className="rounded-full w-30 h-30"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaSPisqu_Aqrbjs9Sm7gJKjJlzxPy-yvWqsw&s"
            alt=""
          />
          <p className="my-4">Email us: support@pwskills.com</p>
        </div>
        <div>
          <div>
            <h2 className="font-bold text-xl mt-4">PW Skills</h2>
            <div className="w-32  h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
            <div>
              <p>About us</p>
              <p>FaQs</p>
              <p>Privacy Policy</p>
            </div>
          </div>
        </div>
        <div>
          <div>
            <h2 className="font-bold text-xl mt-4">Products</h2>
            <div className="w-32  h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
            <div>
              <p>Pw skill Lab</p>
              <p>Job Portal</p>
              <p>Experience Portal</p>
              <p>Become an Affiliate</p>
              <p>Hall of Fame</p>
            </div>
          </div>
        </div>
        <div>
          <div>
            <h2 className="font-bold text-xl mt-4">Links</h2>
            <div className="w-32  h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
            <div>
              <p>Discord Channel</p>
              <p>pw youtube</p>
              <p>Careers</p>
            </div>
          </div>
        </div>
      </footer>
      {/* our footer ends here  */}
    </div>
  );
}

export default App;
