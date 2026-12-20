// "use client"

// export default function Footer() {
//   return (
//     <footer>
//       <p>
//         Copyright © {new Date().getFullYear()} - All right reserved by
//         K-Ash.com
//       </p>
//       <a
//         href="https://www.k-ash.com"
//         target="_blank"
//         rel="external"
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           width="24"
//           height="24"
//           viewBox="0 0 24 24"
//           className="fill-current"
//         >
//           <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
//         </svg>
//       </a>
//     </footer>
//   );
// }

import { Suspense } from 'react';
import { connection } from 'next/server';

async function CopyrightYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer>
      <p>
        Copyright ©{' '}
        <Suspense fallback={<span>2026</span>}>
          <CopyrightYear />
        </Suspense>{' '}
        - All right reserved by K-Ash.com
      </p>
    </footer>
  );
}
