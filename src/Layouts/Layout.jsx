// import React, { Suspense } from "react";
// import Header from "../components/headers/Header";
// import { Outlet } from "react-router";
// import Footer from "../components/Footer";

// function Layout() {
//   return (
//     <div>
//       <Header />
//       <main>
//         <Suspense
//           fallback={
//             <div className="flex items-center justify-center h-screen">
//               <div className="flex flex-col items-center gap-4">
//                 <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
//                 <p className="text-blue-600 text-lg font-semibold">
//                   Лутфан интизор шавед...
//                 </p>
//               </div>
//             </div>
//           }
//         >
//           <Outlet />
//         </Suspense>
//       </main>
//       <Footer />
//     </div>
//   );
// }

// export default Layout;


import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../components/headers/Header";
import Footer from "../components/Footer";

function Layout() {
  const { t } = useTranslation();

  return (
    <div>
      <Header />

      <main>
        <Suspense
          fallback={
            <div className="flex h-screen items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-dashed border-blue-500"></div>

                <p className="text-lg font-semibold text-blue-600">
                  {t("common.loading")}
                </p>
              </div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
