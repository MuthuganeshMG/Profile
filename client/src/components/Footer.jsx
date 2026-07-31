// export default function Footer() {
//   return (
//     <footer className="p-6 bg-black text-white text-center dark:bg-gray-100 dark:text-black">
//       <p className="text-sm">
//         Copyright © {new Date().getFullYear()} | Designed & Developed by
//         <span className="text-red-100 dark:text-blue-600">❤️</span>
//         <span className="text-yellow-400 dark:text-red-500">MG</span>
//       </p>
//       <p className="text-sm mt-2">
//         All rights reserved &nbsp;||&nbsp;Powered by &nbsp;
//         <span className="text-yellow-400 dark:text-red-500">MERN Stack</span>
//       </p>
//     </footer>
//   );
// }

export default function Footer() {
  return (
    <footer className="p-6 bg-black text-white text-center dark:bg-gray-100 dark:text-black">
      <p className="text-sm">
        Copyright © {new Date().getFullYear()} | All Rights Reserved.
      </p> 
      <p className="text-sm mt-2">
        Built with ❤️ by MG &nbsp;&nbsp;&nbsp;||&nbsp;&nbsp;&nbsp; Powered by
        MERN Stack
      </p>
    </footer>
  );
}
