import React from "react";
import { Link } from "react-router-dom";
import type { Work } from "../../data/works";

type WorkLinkProps = { link: Omit<Work["link"], "label"> } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

/** Links to a product: a router link for our own pages, a new tab for everything else. */
export const WorkLink: React.FC<WorkLinkProps> = ({ link, children, ...rest }) =>
  link.to ? (
    <Link to={link.to} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
