# GoldRoad U1 --- Product Reference

> **Working product brief.** Consolidated from the product decisions and
> discussions established so far. This document separates established
> concepts from mockup-stage work, historical payment discussions, and
> unresolved decisions. It does not claim that every described feature
> is already implemented.

## 1. Product identity

**GoldRoad U1** is a role-based professional work, services, and
advertising platform. It connects people and businesses that commission
work with freelancers and businesses that provide services. It also
gives participants ways to showcase eligible completed work and promote
projects, services, or businesses.

Its guiding motto is:

> **Your Role, Your Road!**

GoldRoad U1 is not simply a generic social network, job board, or
portfolio website. Its product areas combine work discovery, service
showcasing, commissioning, professional participation, and advertising.

### Product/company distinction

GoldRoad U1 is a product/platform in the user's wider project portfolio.
It is **not the Decagon umbrella company**. The anticipated
holding-company structure is U1 Inc; GoldRoad U1 is one of the
platform/product initiatives associated with that wider vision.

Historically, GoldRoad U1 has also served as a portfolio/demo project
for demonstrating software-development capabilities. That portfolio
purpose should not be confused with the full long-term product vision.

## 2. Industry and market position

GoldRoad U1 operates in the broad **freelance services, professional
work marketplace, and digital advertising/promotion** space.

It brings together: 1. Clients publishing projects or tasks they want
commissioned. 2. Freelancers discovering suitable client work and
offering their skills. 3. Businesses commissioning work and providing
services. 4. Freelancers publishing eligible completed work in
WorkStores. 5. Participants promoting eligible projects, services, or
businesses through the Ads Section.

The Business role is intended to support both **business-to-customer
(B2C)** and **business-to-business (B2B)** activity.

This is the current product framing. A narrower or temporary market
focus may be adopted later without erasing the wider product identity.

## 3. The three roles

### 3.1 Client --- demand side

Clients commission work from other participants. They can: - Explore the
Marketplace, which connects **WorkStores**, **Top Talents**, and
**Jobs**. - Publish projects or tasks for other users to complete. -
Choose the relevant work type/category when creating a Job. - Promote
their own projects through the Ads Section. - Promote work they
commissioned after the Freelancer or Business has agreed to the
promotion and fully completed and handed over the work.

Clients are the demand party. They influence demand for services,
Freelancer income opportunities, and advertisement ratings within the
platform.

### 3.2 Freelancer --- supply side

Freelancers provide skills and complete work commissioned by Clients.
They can: - Explore **Contracts**, the Freelancer-facing interface for
discovering Client Jobs. - Use the **Category** filter to narrow Jobs by
the work type selected by the Client. - Publish eligible custom
completed work in **WorkStores**. - Promote their own finished projects
through the Ads Section.

**Work ownership/promotion rule:** A Freelancer must not promote a
project or task made for a Client as though the Freelancer has full
custody of it. Client-made work is not publishable by a Freelancer as
the Freelancer's own work.

Freelancers are the supply party. They influence the available
workforce, the supply of skills and completed work, and Client/Business
trust ratings.

### 3.3 Business --- demand and supply

A Business is a hybrid participant. It can commission work and can also
offer to complete work commissioned by other Clients or Businesses.

During registration, the Business participant is classified as one of: -
**Registered sole proprietor** - **Registered organization**

Businesses can: - Commission projects and tasks. - Offer services and
complete work for Clients or other Businesses. - Promote their business
or services in the Ads Section. - Comment on advertisements, allowing
the person who posted an ad to see recommendations or opinions from
actual Businesses about the promoted service or site.

The Business role is intended to support more professional B2C and B2B
connections. Businesses influence work demand, Freelancer hiring, and
service provision across the platform.

## 4. Marketplace

The **Marketplace** is the Client-facing discovery interface. It
connects three distinct areas: - **WorkStores** - **Top Talents** -
**Jobs**

These are related parts of the Marketplace, but they are not synonyms.

### 4.1 WorkStores

**WorkStores** contain custom completed work that Freelancers have
published. They let users discover examples of work Freelancers have
completed and chosen to showcase.

WorkStores are not simply a list of open Jobs, nor are they the same
thing as a Freelancer's private account profile.

### 4.2 Top Talents

**Top Talents** presents top-rated Freelancers according to GoldRoad
U1's own performance checklist. The ranking is intended to be based on
platform-defined Freelancer performance, rather than being an arbitrary
popularity list.

The exact checklist, scoring weights, eligibility rules, and ranking
refresh process have not yet been fully specified.

### 4.3 Jobs

**Jobs** are the projects or tasks that a Client intends to commission
from other participants.

When creating and publishing a Job, the Client chooses its relevant work
type/category and provides a description. The chosen type is important
because it is what the Category filter later uses when filtering Jobs.

The complete Job lifecycle---from publication through proposals,
selection, active work, completion, approval, and handover---still needs
a fully agreed specification.

## 5. Contracts

**Contracts** is the Freelancer-facing interface for exploring Client
Jobs. It is intended to be a more useful Job-discovery experience for
Freelancers because it includes the **Category** filter.

The established definition is that Contracts shows Jobs (Client Jobs).
Whether Contracts will also become the interface for managing active
agreements, milestones, deliverables, and completed contracts has not
yet been conclusively defined.

Do not assume that "Contracts" already means all contract-management
workflows are implemented.

## 6. Category

**Category** is a filter for Jobs/projects in Contracts.

Its logic is based on the type selected by the Client when creating and
publishing a Job: 1. The Client chooses the relevant type/category for
the Job. 2. The Client supplies the Job description. 3. The selected
type is stored with that Job. 4. The Category filter uses the selected
type to filter available Jobs.

The Client's selected type is the filter value; the description gives
additional context about the work.

The final category taxonomy, hierarchy, labels, multi-category rules,
and matching behavior remain to be specified.

## 7. Ads Section

The **Ads Section** is a promotional area within GoldRoad U1. It has
role-specific permissions.

### Client advertising

Clients can promote their own projects and work they commissioned,
provided the Freelancer or Business agreed and the completed work was
fully handed over.

### Freelancer advertising

Freelancers can promote their own finished projects. They cannot claim
full custody of Client-made work or publish a Client's commissioned work
as their own.

### Business advertising and comments

Businesses can promote their business and services they offer.
Businesses can also comment on advertisements. This helps the person who
posted an advertisement see what actual Businesses recommend or think
about the promoted service or site.

### Still to define

Ad formats, campaign duration, paid promotion, targeting, moderation,
reporting, ratings, comment permissions, and ownership/dispute handling
remain open.

## 8. Support section

The **Support** section explains how GoldRoad U1 works. It is intended
to provide practical explanations of Marketplace features, WorkStores,
Top Talents, Jobs, Contracts, Category, role permissions, Ads Section
rules, and other platform workflows and policies.

Support should explain the actual product rules rather than use generic
help text that leaves users unsure what they can do.

## 9. Account registration and identity

### 9.1 Registration journey

The established intended registration flow is: 1. A visitor chooses to
create an account. 2. The visitor selects Client, Freelancer, or
Business. 3. The registration page receives the selected role. 4. The
user provides a display name, registered email, phone number, and
password. 5. If the selected role is Business, the user also identifies
the Business type: registered sole proprietor or registered
organization. 6. After successful account creation, GoldRoad U1 issues a
U1 ID.

Role selection belongs to registration. A returning user should not have
to select a role again every time they log in.

### 9.2 U1 ID

A **U1 ID** is the unique account identifier issued to a user after
registration. The preferred sign-in method is the issued U1 ID. A
registered email address is an alternative sign-in identifier.

The user's role should be stored with the account and resolved by the
authentication system after successful login. A role value in a URL is
only registration/navigation context; it must never be treated as proof
of a user's actual permissions.

The guiding account principle is:

> **One U1 ID · One role · One professional identity.**

### 9.3 Login

The intended login credentials are: - U1 ID + password; or - Registered
email + password.

**Phone numbers are not login credentials.**

A user should not need to reselect Client, Freelancer, or Business
during login. The platform should retrieve the role already associated
with the authenticated account.

### 9.4 Phone number

The phone number is collected during registration for: - Password
recovery/verification. - Contacting Support.

It is not intended to be an alternative username or sign-in credential.

### 9.5 External identity providers

Google and Microsoft sign-in/registration buttons have appeared in the
UI mockups, but they are intentionally disabled in the current mockup
stage. Their eventual implementation has not been established.

### 9.6 Authentication status

The Login and Register pages discussed so far are UI mockups. Their
submit handlers have been placeholders, not working authentication or
account-creation services. A backend must eventually validate
credentials, create accounts, issue U1 IDs, persist roles, and enforce
authorization.

## 10. Visual identity and interface direction

The visual direction is a distinctive combination of warm gold, teal,
and purple, supported by expressive typography and generous whitespace.

### 10.1 Gold gradient

The authentication split-view uses this gold palette: - `#e7aa51` -
`#ffe499` - `#8d5a1b` - `#e7aa51` - `#ac7031`

The gold gradient is the visual foundation of the left-side role/context
panel.

### 10.2 Teal and purple

Gold is not supposed to replace the entire original palette. - **Teal**
is part of the product's established accent direction. - **Purple** is
part of the original accent palette and is intended for selected
highlights and elements such as the "Quick Context..." dropdown label. -
Gold remains the dominant warm gradient for the relevant split-view
panel.

The exact final teal and purple design tokens should be taken from the
existing project theme files when integrating UI changes. Do not invent
or silently replace established palette values.

### 10.3 Typography

The design direction uses: - A distinctive serif face for large
editorial headings. - Clean, readable supporting typography. - **Borel**
for the "Quick Context..." dropdown label, with the purple highlight
treatment discussed for the auth pages.

The intended effect is refined, spacious, and professional---not crowded
with excessive labels, icons, or explanatory jargon.

### 10.4 Authentication split-view

The Login and Register mockups use a two-panel layout: - Left panel:
gold gradient, motto, role-specific welcome/context, collapsible "Quick
Context..." section, and footer. - Right panel: form and theme toggle.

Each panel is intended to scroll independently on desktop. The theme
toggle belongs on the right panel only.

The left panel should not carry an unnecessary GoldRoad U1 shield/brand
mark at the top. The user specifically requested a minimal left panel.

### 10.5 Motto

> **Your Role, Your Road!**

This phrase should be reused consistently where appropriate.

## 11. Routing and frontend architecture

### 11.1 Router

The frontend uses **TanStack Router**, not React Router.

The auth routes discussed are: - `/login` - `/register`

The route files are intended to live under `routes/` and use TanStack
Router's file-route pattern with `createFileRoute`.

### 11.2 Authentication feature location

The page components belong under:

``` text
features/
  authentication/
    Login.jsx
    Register.jsx
    RoleSelection.jsx
```

The route files belong under:

``` text
routes/
  login.jsx
  register.jsx
```

The route components should import the page components from the
authentication feature directory, for example:

``` jsx
import Login from '../features/authentication/Login'
```

and:

``` jsx
import Register from '../features/authentication/Register'
```

Adjust relative paths only if the actual project tree differs.

### 11.3 Registration role handoff

The intended registration path is:

``` text
Public landing page
       |
       +---- Log in -----------------> /login
       |
       +---- Create account
                    |
                    v
              RoleSelection
                    |
          selected role is passed
                    |
                    v
             /register?role=...
                    |
                    v
                Register
```

The selected role is passed through TanStack Router search parameters.
The role is registration context and should be validated against: -
`client` - `freelancer` - `business`

The user explicitly clarified that this is a mockup and does not need
`sessionStorage` for this role handoff. Do not add `sessionStorage` or
unrelated state persistence to solve a problem that the route search
parameter already handles.

### 11.4 Login role resolution

Login is a separate path:

``` text
Public landing page
       |
       v
     /login
       |
       v
U1 ID or registered email + password
       |
       v
Authentication
       |
       v
Backend resolves stored role and permissions
```

Login should not require a new role selection. The role should come from
the authenticated account record, not from a role-selection screen or an
untrusted query parameter.

### 11.5 Current implementation boundary

The route and page work discussed so far is primarily frontend/mockup
work. It does not establish that backend authentication, account
persistence, authorization, payments, or marketplace workflows are
operational.

## 12. Payment discussions and monetization concepts

Payment-related ideas have been discussed at different stages. They
should be treated as historical design discussions unless and until a
current implementation decision is made.

### 12.1 Payment providers discussed

-   **PayPal** --- discussed in connection with Pin-points purchases.
-   **Paystack** --- discussed in connection with marketplace/payment
    capabilities.

The exact final provider architecture, settlement flow, currencies,
fees, escrow behavior, and payout rules have not been fully established.

### 12.2 Pin-points

**Pin-points** were discussed as a purchasable platform credit/token
concept.

Previously discussed policy details included: - Pin-points purchases are
generally non-refundable. - A refund exception was discussed within a
five-minute window. - A maximum of one trial per day was discussed.

These are prior policy concepts, not proof of a currently deployed
payment or refund system. They should be reconfirmed before being
treated as active commercial policy.

### 12.3 Marketplace transactions

The wider vision includes payment capabilities associated with
marketplace activity. However, the detailed transaction lifecycle is
still open, including: - When a Client pays. - Whether funds are held
pending completion. - How milestones or staged payments work. - When a
Freelancer or Business receives payment. - What happens when work is
disputed, cancelled, or refunded. - How platform fees and provider fees
are handled. - How payment methods are stored and protected.

### 12.4 Portfolio/demo distinction

GoldRoad U1 has also been considered as a portfolio case study
demonstrating transaction/payment architecture. The user explicitly
discussed not needing to create a fully operational marketplace with
real customers merely to demonstrate an architecture concept.

The project must distinguish honestly between: - Implemented and tested
payment functionality. - A designed architecture or documented
workflow. - A planned feature.

Do not claim that real payments, escrow, payouts, or customer
transactions work unless they have actually been implemented and
verified.

## 13. Product areas and status summary

  --------------------------------------------------------------------------
  Area                    Established understanding  Status in this
                                                     reference
  ----------------------- -------------------------- -----------------------
  Product identity        Role-based professional    Defined at
                          work, services, and        product-concept level
                          advertising ecosystem      

  Client                  Demand-side participant    Defined
                          who commissions work       

  Freelancer              Supply-side participant    Defined
                          who completes work         

  Business                Hybrid demand-and-supply   Defined
                          participant                

  Marketplace             Connects WorkStores, Top   Defined concept
                          Talents, and Jobs          

  WorkStores              Custom completed work      Defined concept
                          published by Freelancers   

  Top Talents             Top-rated Freelancers      Checklist details open
                          based on U1 performance    
                          checklist                  

  Jobs                    Projects/tasks Clients     Defined concept;
                          commission                 lifecycle open

  Contracts               Freelancer-facing Client   Basic definition
                          Job discovery interface    established

  Category                Filters Jobs by            Basic definition
                          Client-selected type       established

  Ads Section             Role-specific              Core permissions
                          project/service/business   defined; detailed rules
                          promotion                  open

  Support                 Explains product features  Purpose defined
                          and rules                  

  Registration            Role selection, display    Flow defined; backend
                          name, email, phone,        not established
                          password; Business type    
                          where relevant             

  U1 ID                   Unique account identifier  Concept defined
                          issued after registration  

  Login                   U1 ID or email + password; Intended flow defined
                          phone excluded             

  Visual identity         Gold gradient, teal/purple Direction established;
                          accents, editorial serif   exact tokens should be
                          typography, Borel accent   read from project theme

  Routing                 TanStack Router, `/login`, Intended architecture
                          `/register`,               defined
                          authentication feature     
                          components                 

  Payments                PayPal, Paystack,          Historical discussions;
                          Pin-points, marketplace    final implementation
                          transaction concepts       open
  --------------------------------------------------------------------------

## 14. Open product decisions

The following points should be resolved before they are treated as
product rules:

1.  **Job lifecycle:** What happens from Job publication to
    proposal/application, selection, active work, completion, approval,
    and handover?
2.  **Contracts scope:** Is Contracts only a Job discovery interface, or
    will it also manage active agreements?
3.  **Top Talents checklist:** Which measurable criteria and weights
    determine ranking?
4.  **WorkStores publishing:** What proof, metadata, ownership
    declaration, and moderation are required?
5.  **Ads governance:** What are the rules for ratings, comments,
    moderation, reporting, campaign duration, and paid placement?
6.  **Business verification:** What evidence is required for sole
    proprietors and registered organizations?
7.  **Administrator role:** What controls, moderation powers, and audit
    responsibilities do administrators have?
8.  **Payments:** What is the actual flow for funding work, milestones,
    completion, disputes, refunds, payouts, and fees?
9.  **Pin-points:** Are the previous purchase, refund, and trial
    policies still current?
10. **Temporary product scope:** Which areas should be active in the
    next development phase, and which should be paused without changing
    the long-term product identity?

## 15. Working principles

-   Preserve the user's defined terminology. Do not casually rename
    product features.
-   Do not turn a specific product rule into generic marketplace
    language.
-   Keep Client, Freelancer, and Business permissions distinct.
-   Treat Business as a hybrid participant, not merely a larger
    Freelancer account.
-   Keep role selection in registration; do not require it again during
    login.
-   Phone number is for recovery and Support contact, not login.
-   Treat U1 ID as the preferred sign-in identifier and registered email
    as an alternative.
-   Use TanStack Router and the established `features/authentication/`
    component location.
-   Do not add `sessionStorage` to the registration role handoff unless
    the architecture is deliberately changed.
-   Preserve the gold, teal, and purple visual identity; do not let the
    gold gradient replace the accent palette.
-   Distinguish mockups, designs, planned features, and working
    implementations.
-   Do not claim payment or security functionality that has not been
    built and tested.

------------------------------------------------------------------------

**End of working product reference.**
