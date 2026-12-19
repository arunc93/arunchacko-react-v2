import React from "react";
import { profile } from "../content/profile.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="site-footer__note">Designed and built by {profile.firstName} in React.</p>
        <a className="text-link" href="#top">Back to top</a>
      </div>
    </footer>
  );
}
