import { Sora } from "next/font/google";
import Head from "next/head";

import Header from "../components/Header";
import Nav from "../components/Nav";
import TopLeftImg from "../components/TopLeftImg";

// setup font
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const Layout = ({ children }) => {
  return (
    <main
      className={`page bg-site text-white bg-cover bg-no-repeat ${sora.variable} font-sora relative`}
    >
      {/* metadata */}
      <Head>
        <title>Jeffrey Milam | Portfolio</title>
        <meta
          name="description"
          content="Jeffrey Milam is a Senior Software Engineer with 11+ years building AI-enabled products, agent workflows, and full-stack systems across ecommerce, e-learning, fintech, and workflow automation."
        />
        <meta
          name="keywords"
          content="jeffrey milam, senior software engineer, ai engineer, llm, rag, agent workflows, react, next, nextjs, python, node, typescript, microservices, cloud, aws, gcp, portfolio"
        />
        <meta name="author" content="Jeffrey Milam" />
        <meta name="theme-color" content="#f13024" />
      </Head>

      <TopLeftImg />
      <Nav />
      <Header />

      {/* main content */}
      {children}
    </main>
  );
};

export default Layout;
