### Feature: Direct ads with Google fallback

**User story:** As a site owner, I want to show direct customer/company ads in selected placements and fall back to Google AdSense when no eligible direct campaign is available.

**API (proposal or agreed)**
- Method/path: `GET /api/ads/placement/:slot`
- Request body/query: Slot path param. Supported slots in the MVP are `home-inline`, `age-inline`, and `pregnancy-inline`.
- Response:
  - `200` direct ad response:
    ```json
    {
      "slot": "age-inline",
      "source": "direct",
      "fallback": "google-adsense",
      "ad": {
        "creativeId": "age-milestone-photo-session",
        "advertiserName": "Milestone Photo Studio",
        "headline": "Celebrate milestones with a portrait session",
        "description": "Birthday and family photography packages designed for milestone moments.",
        "targetUrl": "https://example.com/milestone-photo-studio/birthday-portraits",
        "ctaLabel": "View packages",
        "sponsorshipLabel": "Sponsored by Milestone Photo Studio"
      },
      "tracking": {
        "impressionUrl": "https://your-site.example/api/ads/impression",
        "clickUrl": "https://your-site.example/api/ads/click/age-milestone-photo-session"
      }
    }
    ```
  - `200` Google fallback response:
    ```json
    {
      "slot": "age-inline",
      "source": "google-adsense",
      "fallback": "google-adsense",
      "ad": null,
      "reason": "no-eligible-campaign"
    }
    ```
  - `404` invalid slot:
    ```json
    {
      "error": {
        "code": "INVALID_AD_SLOT",
        "message": "The requested ad slot is not configured."
      }
    }
    ```
- Method/path: `POST /api/ads/impression`
- Request body/query:
  ```json
  {
    "creativeId": "age-milestone-photo-session",
    "slot": "age-inline",
    "pagePath": "/age"
  }
  ```
- Response:
  - `200`:
    ```json
    {
      "ok": true,
      "event": {
        "creativeId": "age-milestone-photo-session",
        "slot": "age-inline",
        "pagePath": "/age",
        "referrer": "https://your-site.example/age",
        "timestamp": "2026-03-20T00:00:00.000Z",
        "eventType": "impression"
      }
    }
    ```
  - `400` invalid payload
  - `404` creative/slot mismatch
- Method/path: `GET /api/ads/click/:creativeId?pagePath=/age`
- Request body/query: Creative ID path param and optional `pagePath` query string for reporting context.
- Response:
  - `307` redirect to the advertiser's approved target URL
  - `404` if the creative does not exist
- Auth: none for MVP internal integration

**UI needs**
- Screens/states: loading while fetching placement data, direct-ad render if `source=direct`, Google AdSense fallback if `source=google-adsense`, and a no-op hidden state if the slot request errors.
- Validation: Only call impression tracking for direct ads that actually rendered. Clicks should go through the `clickUrl` returned by the API rather than linking directly to the advertiser URL.

**Open questions**
- Should the frontend show a shared sponsored-ad component across all calculator pages, or page-specific creatives per placement?
- When a placement has no direct ad, should the frontend always render AdSense immediately or support a site-owned house ad fallback first?

**Definition of done**
- [ ] Types or OpenAPI updated
- [ ] Backend validates all inputs; errors are structured
- [ ] Frontend handles all documented error cases
- [ ] Basic a11y checked on new UI
