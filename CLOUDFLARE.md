# Publishing the guide

Push to main to publish via the minahollower-guide Cloudflare Pages project.
The build copies root HTML files, robots.txt, ads.txt, sitemap.xml and the assets, blog, database and tools directories to dist.
Keep new public files within those paths or update the Pages build command.
Verify the production deployment commit in Cloudflare before checking both public domains.
A GitHub push webhook requests a production build of main. Pushes to other branches may rebuild main without publishing those branches.
