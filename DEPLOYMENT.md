# 🚀 Deployment Guide - GitHub Pages Setup

This guide will help you deploy your Coordinate Tracker app to GitHub Pages so anyone can access it via a public URL.

## Quick Setup (5 minutes)

### Step 1: Enable GitHub Pages

1. Go to your repository: https://github.com/luis-roset/location-app
2. Click on **Settings** (top menu)
3. In the left sidebar, click **Pages**
4. Under **Source**, select **GitHub Actions** from the dropdown
5. The page will refresh - you're done!

### Step 2: Verify Deployment

After enabling GitHub Pages:

1. Go to the **Actions** tab in your repository
2. You should see a workflow running called "Deploy to GitHub Pages"
3. Wait for it to complete (usually takes 1-2 minutes)
4. Once complete, your app will be live at:
   
   **https://luis-roset.github.io/location-app/**

### Step 3: Test Your Live App

1. Visit: https://luis-roset.github.io/location-app/
2. Allow location permissions when prompted
3. Your coordinates should display!

## Alternative: Manual Deployment Check

If the automatic deployment doesn't trigger, you can manually trigger it:

1. Go to **Actions** tab
2. Click on "Deploy to GitHub Pages" workflow
3. Click **Run workflow** button
4. Select `main` branch
5. Click **Run workflow**

## Troubleshooting

### Issue: 404 Error on GitHub Pages URL

**Solution:**
- Wait 2-3 minutes after enabling Pages
- Check Actions tab to ensure deployment completed
- Verify Pages is enabled in Settings → Pages

### Issue: Workflow Not Running

**Solution:**
1. Go to Settings → Actions → General
2. Under "Workflow permissions", select "Read and write permissions"
3. Click Save
4. Go to Actions tab and manually trigger the workflow

### Issue: Location Permission Denied

**Solution:**
- GitHub Pages uses HTTPS automatically (required for Geolocation API)
- Users must manually allow location access in their browser
- This is expected behavior for privacy/security

## Updating Your App

Every time you push changes to the `main` branch, GitHub Actions will automatically redeploy your app:

```bash
# Make your changes to files
git add .
git commit -m "Description of changes"
git push origin main
```

The app will automatically update at https://luis-roset.github.io/location-app/ within 1-2 minutes.

## Custom Domain (Optional)

If you want to use a custom domain like `coordinates.yourdomain.com`:

1. Go to Settings → Pages
2. Under "Custom domain", enter your domain
3. Follow GitHub's instructions to configure DNS
4. Enable "Enforce HTTPS"

## Monitoring

### Check Deployment Status
- Go to: https://github.com/luis-roset/location-app/actions
- Green checkmark = successful deployment
- Red X = deployment failed (check logs)

### View Live Site
- Production URL: https://luis-roset.github.io/location-app/
- Always uses HTTPS (required for geolocation)

## Security Notes

✅ **HTTPS Enabled**: GitHub Pages automatically provides HTTPS
✅ **No Backend Required**: Pure frontend app, no server needed
✅ **Privacy Protected**: Location data never leaves the user's browser
✅ **No API Keys**: Uses browser's native Geolocation API

## Next Steps

After deployment, you can:

1. Share the URL with anyone: https://luis-roset.github.io/location-app/
2. Add the URL to your repository description
3. Create a QR code linking to your app
4. Embed it in other websites using an iframe

## Support

If you encounter issues:
1. Check the Actions tab for deployment logs
2. Verify Settings → Pages shows "GitHub Actions" as source
3. Ensure your repository is public (or you have GitHub Pro for private repos)
4. Review the workflow file: `.github/workflows/deploy.yml`

---

**Your app is now ready to be deployed!** 🎉

Just follow Step 1 above to enable GitHub Pages, and your app will be live in minutes.