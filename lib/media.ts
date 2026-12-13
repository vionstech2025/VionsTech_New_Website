/*
  Every image the site uses, imported statically so Next.js knows the size,
  generates a blur placeholder and fails the build if a file goes missing.
  To swap a picture, replace the file in /public/images (keep the name) or
  point the import at a new file.
*/
import logo from "@/public/images/vions-logo-blue.png";

import smartTouchDispenser from "@/public/images/smart-touch-dispenser.jpg";
import stController from "@/public/images/st-controller.jpg";

import swmsDisplayFountain from "@/public/images/swms-display-fountain.jpg";

import contactlessBottleFiller from "@/public/images/contactless-bottle-filler.jpg";
import contactlessController from "@/public/images/contactless-controller.jpg";

import facilityOffice from "@/public/images/facility-office.jpg";
import dustbinDashboard from "@/public/images/dustbin-dashboard.jpg";

import pelBb01 from "@/public/images/pel-bb01.jpg";
import pelBb06 from "@/public/images/pel-bb06.jpg";
import pelBb120 from "@/public/images/pel-bb120.jpg";
import pelBb150 from "@/public/images/pel-bb150.jpg";
import pelBb240 from "@/public/images/pel-bb240.jpg";
import pelBb360 from "@/public/images/pel-bb360.jpg";
import pelBaler from "@/public/images/pel-baler.jpg";
import pelCompactor from "@/public/images/pel-compactor.jpg";
import pelSiteConcourse from "@/public/images/pel-site-concourse.jpg";
import pelSiteForecourt from "@/public/images/pel-site-forecourt.jpg";
import pelSiteLalbagh from "@/public/images/pel-site-lalbagh.jpg";
import pelSiteSide from "@/public/images/pel-site-side.jpg";
import pelSiteWall from "@/public/images/pel-site-wall.jpg";

export const img = {
  logo,
  smartTouchDispenser,
  stController,
  swmsDisplayFountain,
  contactlessBottleFiller,
  contactlessController,
  facilityOffice,
  dustbinDashboard,
  pelBb01,
  pelBb06,
  pelBb120,
  pelBb150,
  pelBb240,
  pelBb360,
  pelBaler,
  pelCompactor,
  pelSiteConcourse,
  pelSiteForecourt,
  pelSiteLalbagh,
  pelSiteSide,
  pelSiteWall,
};

/* Videos are served as-is from /public/video */
export const video = {
  reel: "/video/vions-product-reel.mp4",
  smartTouchAirport: "/video/smart-touch-airport.mp4",
  smartTouchCloseup: "/video/smart-touch-closeup.mp4",
  swmsAirport: "/video/swms-airport.mp4",
  contactlessBottleFiller: "/video/contactless-bottle-filler.mp4",
};
