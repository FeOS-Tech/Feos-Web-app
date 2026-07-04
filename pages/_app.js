import "@/styles/globals.css";
import Layout from "./Layout";
import { useRouter } from "next/router";
// import "react-quill/dist/quill.snow.css"; //? css of react-quill

export default function App({ Component, pageProps }) {
  const router = useRouter();

  return (
    <div className="scrollbar-hide">
      <Layout>
        <Component {...pageProps} key={router.asPath} />
      </Layout>
    </div>
  );
}
