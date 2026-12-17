document.addEventListener("DOMContentLoaded", () => {
  const productRow = document.getElementById("menProductRow");
  const pagination = document.getElementById("menPagination");
  const seeMoreBtn = document.getElementById("menSeeMoreBtn");

  if (!productRow || !pagination) return;

  const pagesData = {
    1: [
      {
        kicker: "MEN · CAPS",
        title: "Debit Neon Graffiti Cap",
        price: "₦350,000",
        href: "#debit-neon-cap",
      },
      {
        kicker: "MEN · PANTS",
        title: "Debit Orange Jean palazoo",
        price: "₦400,000",
        href: "#debit-orange-palazoo",
      },
      {
        kicker: "MEN · SHIRTS",
        title: "Bank of Debit white",
        price: "₦350,000",
        href: "#bank-of-debit-white",
      },
      {
        kicker: "MEN · JERSEYS",
        title: "Debit Red Jersey",
        price: "₦400,000",
        href: "#debit-red-jersey",
      },
    ],
    2: [
      {
        kicker: "MEN · SHIRTS",
        title: "D$bit non_stone short sleeve botton up white",
        price: "₦400,000",
        href: "#debit-shirt-white",
      },
      {
        kicker: "MEN · T-SHIRTS",
        title: "D$bit bodyhug black",
        price: "₦350,000",
        href: "#debit-bodyhug-black",
      },
      {
        kicker: "MEN · SHIRTS",
        title: "Debit stone crested polo blue",
        price: "₦500,000",
        href: "#debit-polo-blue",
      },
      {
        kicker: "MEN · T-SHIRTS",
        title: "D$BIT Signature Tank",
        price: "₦300,000",
        href: "#debit-signature-tank",
      },
    ],
    3: [
      {
        kicker: "MEN · JACKETS",
        title: "D$bit long sleeve hoodie red",
        price: "₦450,000",
        href: "#debit-hoodie-red",
      },
      {
        kicker: "MEN · JACKETS",
        title: "D$bit long sleeve hoodie black",
        price: "₦450,000",
        href: "#debit-hoodie-black",
      },
      {
        kicker: "MEN · SHORTS",
        title: "Debit Classic Logo Track Shorts",
        price: "₦280,000",
        href: "#debit-track-shorts",
      },
      {
        kicker: "MEN · HEADWEAR'S",
        title: "Debit Embroidered Trucker Hat",
        price: "₦220,000",
        href: "#debit-trucker-hat",
      },
    ],
    4: [
      {
        kicker: "MEN · GLASSES",
        title: "Debit Sculpted Acetate Frames",
        price: "₦380,000",
        href: "#debit-frames",
      },
      {
        kicker: "MEN · BELTS",
        title: "Debit Monogram Leather Belt",
        price: "₦260,000",
        href: "#debit-belt",
      },
      {
        kicker: "MEN · SOCKS",
        title: "Debit Ribbed Crew Socks Pack",
        price: "₦95,000",
        href: "#debit-socks",
      },
      {
        kicker: "MEN · PANTS",
        title: "Debit Heavyweight Cargo Pants",
        price: "₦420,000",
        href: "#debit-cargo",
      },
    ],
  };

  const totalPages = Object.keys(pagesData).length;
  let currentPage = 1;

  const prevBtn = pagination.querySelector('[data-action="prev"]');
  const nextBtn = pagination.querySelector('[data-action="next"]');
  const pageButtons = Array.from(pagination.querySelectorAll("[data-page]"));

  function createCardMarkup(item) {
    return `
      <article class="men-info-item">
        <a href="${item.href}" class="men-info-item__link">
          <span class="men-info-item__kicker">${item.kicker}</span>
          <h3 class="men-info-item__title">${item.title}</h3>
          <p class="men-info-item__price">${item.price}</p>
        </a>
      </article>
    `;
  }

  function renderPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;

    productRow.classList.add("is-updating");
    setTimeout(() => {
      productRow.innerHTML = pagesData[currentPage]
        .map(createCardMarkup)
        .join("");
      productRow.classList.remove("is-updating");
    }, 120);

    pageButtons.forEach((btn) => {
      const btnPage = Number(btn.dataset.page);
      const isCurrent = btnPage === currentPage;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
  }

  pagination.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target || target.disabled) return;

    if (target.dataset.page) {
      renderPage(Number(target.dataset.page));
    } else if (target.dataset.action === "prev") {
      renderPage(currentPage - 1);
    } else if (target.dataset.action === "next") {
      renderPage(currentPage + 1);
    }
  });

  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const nextToAppend = currentPage < totalPages ? currentPage + 1 : 1;
      const extraMarkup = pagesData[nextToAppend]
        .map(createCardMarkup)
        .join("");
      productRow.insertAdjacentHTML("beforeend", extraMarkup);
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("lookbookGrid");
  const modal = document.getElementById("lookbookModal");
  const modalImg = document.getElementById("lookbookModalImg");
  const modalCaption = document.getElementById("lookbookModalCaption");

  if (!grid || !modal || !modalImg || !modalCaption) return;

  function openPreview(imgSrc, altText) {
    modalImg.src = imgSrc;
    modalImg.alt = altText;
    modalCaption.textContent = altText;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", (event) => {
    const tile = event.target.closest(".lookbook-tile");
    if (!tile) return;

    const img = tile.querySelector("img");
    if (!img) return;

    event.preventDefault();
    const title = tile.dataset.piece || img.alt || "Lookbook Piece";
    openPreview(img.currentSrc || img.src, title);
  });

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closePreview();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closePreview();
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("menProductSearch");
  const countLabel = document.getElementById("menProductCount");
  const subcategoryTitle = document.getElementById("menSubcategoryTitle");

  if (!searchInput) return;

  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.trim();

    // Broadcast search query so connected product grids can filter dynamically
    document.dispatchEvent(
      new CustomEvent("menCollection:search", {
        detail: {
          query,
          updateCount(total) {
            if (countLabel) {
              countLabel.textContent = `${total} ${total === 1 ? "Product" : "Products"}`;
            }
          },
          updateHeading(label) {
            if (subcategoryTitle && label) {
              subcategoryTitle.textContent = label;
            }
          },
        },
      }),
    );
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("naSearchInput");
  const sortSelect = document.getElementById("naSortSelect");
  const countLabel = document.getElementById("naProductCount");
  const resultsBody = document.getElementById("naResultsBody");
  const emptyState = document.getElementById("naEmptyState");

  if (!searchInput || !sortSelect) return;

  function emitFilterState() {
    const query = searchInput.value.trim();
    const sortBy = sortSelect.value;

    // Broadcast search + sort state to any connected product grid
    document.dispatchEvent(
      new CustomEvent("newArrivals:filter", {
        detail: {
          query,
          sortBy,
          updateView({ total = 0, emptyMessage = "No products found" } = {}) {
            if (countLabel) {
              countLabel.textContent = `${total} ${total === 1 ? "Product" : "Products"}`;
            }

            if (emptyState && resultsBody) {
              emptyState.textContent = emptyMessage;
              emptyState.hidden = total > 0;
            }
          }
        }
      })
    );
  }

  searchInput.addEventListener("input", emitFilterState);
  sortSelect.addEventListener("change", emitFilterState);
});document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("debitProductRowGrid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".product-card"));

  // Sync with live search / sort events from catalog headers
  function applyCatalogFilter(query = "", sortBy = "", callback) {
    const normalized = query.trim().toLowerCase();
    let matchedCards = cards.filter((card) => {
      const title = (card.dataset.title || "").toLowerCase();
      const category = (card.dataset.category || "").toLowerCase();
      const matches = !normalized || title.includes(normalized) || category.includes(normalized);
      card.classList.toggle("is-hidden", !matches);
      return matches;
    });

    if (sortBy) {
      const sorted = [...cards].sort((a, b) => {
        const priceA = Number(a.dataset.price || 0);
        const priceB = Number(b.dataset.price || 0);
        const titleA = (a.dataset.title || "").toLowerCase();
        const titleB = (b.dataset.title || "").toLowerCase();

        if (sortBy === "price-asc") return priceA - priceB;
        if (sortBy === "price-desc") return priceB - priceA;
        if (sortBy === "title-asc") return titleA.localeCompare(titleB);
        return 0;
      });

      sorted.forEach((card) => grid.appendChild(card));
      matchedCards = sorted.filter((card) => !card.classList.contains("is-hidden"));
    }

    if (typeof callback === "function") {
      callback({ total: matchedCards.length });
    }
  }

  document.addEventListener("menCollection:search", (event) => {
    const { query, updateCount } = event.detail || {};
    applyCatalogFilter(query, "", updateCount);
  });

  document.addEventListener("newArrivals:filter", (event) => {
    const { query, sortBy, updateView } = event.detail || {};
    applyCatalogFilter(query, sortBy, updateView);
  });

  // Dispatch product selection event for cart/detail integration
  grid.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    const card = event.target.closest(".product-card");
    if (!link || !card) return;

    document.dispatchEvent(
      new CustomEvent("product:select", {
        detail: {
          title: card.dataset.title,
          price: Number(card.dataset.price || 0),
          category: card.dataset.category
        }
      })
    );
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("debitNavToggle");
  const mobileDrawer = document.getElementById("debitMobileDrawer");
  const searchTrigger = document.getElementById("debitSearchTrigger");
  const searchDrawer = document.getElementById("debitSearchDrawer");
  const searchInput = document.getElementById("debitGlobalSearch");
  const searchClose = document.getElementById("debitSearchClose");
  const bagCount = document.getElementById("debitBagCount");

  // Toggle mobile navigation drawer
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
      if (!isExpanded && searchDrawer) {
        searchDrawer.hidden = true;
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // Toggle global search bar
  if (searchTrigger && searchDrawer && searchInput) {
    searchTrigger.addEventListener("click", () => {
      const opening = searchDrawer.hidden;
      searchDrawer.hidden = !opening;
      if (opening) {
        if (mobileDrawer && navToggle) {
          mobileDrawer.hidden = true;
          navToggle.setAttribute("aria-expanded", "false");
        }
        searchInput.focus();
      }
    });

    if (searchClose) {
      searchClose.addEventListener("click", () => {
        searchDrawer.hidden = true;
      });
    }

    searchInput.addEventListener("input", (event) => {
      document.dispatchEvent(
        new CustomEvent("debitNavbar:search", {
          detail: { query: event.target.value.trim() }
        })
      );
    });
  }

  // Sync bag badge count when items are added elsewhere on the page
  document.addEventListener("bag:updated", (event) => {
    const count = Number((event.detail && event.detail.count) || 0);
    if (!bagCount) return;
    bagCount.textContent = String(count);
    bagCount.hidden = count <= 0;
  });
});document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("debitFooterNewsletter");
  const emailInput = document.getElementById("debitFooterEmail");
  const feedback = document.getElementById("debitFooterFeedback");

  if (!form || !emailInput || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      feedback.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    feedback.textContent = "Subscribed to debit updates.";
    emailInput.value = "";

    document.dispatchEvent(
      new CustomEvent("newsletter:subscribe", {
        detail: { email }
      })
    );
  });
});document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("allSearchInput");
  const sortSelect = document.getElementById("allSortSelect");
  const countEl = document.getElementById("allProductCount");
  const gridEl = document.getElementById("allProductsGrid");
  const emptyEl = document.getElementById("allEmptyMessage");

  if (!searchInput || !sortSelect || !gridEl) return;

  const cards = Array.from(gridEl.querySelectorAll(".all-card"));
  const initialTotalLabel = countEl ? countEl.textContent : `${cards.length} Products`;

  function updateCatalog() {
    const query = searchInput.value.trim().toLowerCase();
    const sortBy = sortSelect.value;

    const sortedCards = [...cards].sort((a, b) => {
      const priceA = Number(a.dataset.price || 0);
      const priceB = Number(b.dataset.price || 0);
      const titleA = (a.dataset.title || "").toLowerCase();
      const titleB = (b.dataset.title || "").toLowerCase();
      const orderA = Number(a.dataset.order || 0);
      const orderB = Number(b.dataset.order || 0);

      if (sortBy === "price-asc") return priceA - priceB;
      if (sortBy === "price-desc") return priceB - priceA;
      if (sortBy === "title-asc") return titleA.localeCompare(titleB);
      return orderA - orderB;
    });

    let visibleCount = 0;

    sortedCards.forEach((card) => {
      const title = (card.dataset.title || "").toLowerCase();
      const isMatch = !query || title.includes(query);
      card.classList.toggle("is-hidden", !isMatch);
      if (isMatch) visibleCount += 1;
      gridEl.appendChild(card);
    });

    if (countEl) {
      countEl.textContent = query
        ? `${visibleCount} ${visibleCount === 1 ? "Product" : "Products"}`
        : initialTotalLabel;
    }

    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  }document.addEventListener("DOMContentLoaded", () => {
  const metaCards = Array.from(document.querySelectorAll(".catalog-meta-card"));
  const mediaCards = Array.from(document.querySelectorAll(".catalog-media-card"));
  const allItems = [...metaCards, ...mediaCards];

  if (!allItems.length) return;

  function filterItems(query = "") {
    const term = query.trim().toLowerCase();
    allItems.forEach((item) => {
      const title = (item.dataset.title || "").toLowerCase();
      const category = (item.dataset.category || "").toLowerCase();
      const matches = !term || title.includes(term) || category.includes(term);
      item.classList.toggle("is-hidden", !matches);
    });
  }

  document.addEventListener("debitNavbar:search", (event) => {
    filterItems((event.detail && event.detail.query) || "");
  });

  document.addEventListener("newArrivals:filter", (event) => {
    filterItems((event.detail && event.detail.query) || "");
  });
});

  searchInput.addEventListener("input", updateCatalog);
  sortSelect.addEventListener("change", updateCatalog);
});
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("debitTanksRowGrid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".tanks-card"));

  function filterAndSort(query = "", sortBy = "") {
    const term = query.trim().toLowerCase();

    const ordered = [...cards].sort((a, b) => {
      const priceA = Number(a.dataset.price || 0);
      const priceB = Number(b.dataset.price || 0);
      const titleA = (a.dataset.title || "").toLowerCase();
      const titleB = (b.dataset.title || "").toLowerCase();

      if (sortBy === "price-asc") return priceA - priceB;
      if (sortBy === "price-desc") return priceB - priceA;
      if (sortBy === "title-asc") return titleA.localeCompare(titleB);
      return 0;
    });

    ordered.forEach((card) => {
      const title = (card.dataset.title || "").toLowerCase();
      const category = (card.dataset.category || "").toLowerCase();
      const matches = !term || title.includes(term) || category.includes(term);
      card.classList.toggle("is-hidden", !matches);
      grid.appendChild(card);
    });
  }

  document.addEventListener("debitNavbar:search", (event) => {
    filterAndSort((event.detail && event.detail.query) || "");
  });

  document.addEventListener("newArrivals:filter", (event) => {
    const { query = "", sortBy = "" } = event.detail || {};
    filterAndSort(query, sortBy);
  });

  grid.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    const card = event.target.closest(".tanks-card");
    if (!link || !card) return;

    document.dispatchEvent(
      new CustomEvent("product:select", {
        detail: {
          title: card.dataset.title,
          price: Number(card.dataset.price || 0),
          category: card.dataset.category
        }
      })document.addEventListener("DOMContentLoaded", () => {
  const loadMoreBtn = document.getElementById("debitLoadMoreBtn");
  const loadMoreLabel = document.getElementById("debitLoadMoreLabel");
  const loadMoreStatus = document.getElementById("debitLoadMoreStatus");

  if (loadMoreBtn && loadMoreLabel) {
    let remaining = Math.max(0, Number(loadMoreBtn.dataset.remaining || 0));
    const step = Math.max(1, Number(loadMoreBtn.dataset.step || 8));

    function renderRemainingState() {
      if (remaining > 0) {
        loadMoreLabel.textContent = `LOAD MORE (${remaining} REMAINING)`;
        loadMoreBtn.disabled = false;
      } else {
        loadMoreLabel.textContent = "ALL PRODUCTS LOADED";
        loadMoreBtn.disabled = true;
      }
    }

    renderRemainingState();

    loadMoreBtn.addEventListener("click", () => {
      if (remaining <= 0) return;
      const loadedBatch = Math.min(step, remaining);
      remaining -= loadedBatch;
      renderRemainingState();

      if (loadMoreStatus) {
        loadMoreStatus.textContent =
          remaining > 0
            ? `Loaded ${loadedBatch} more products.`
            : "Showing all available products.";
      }

      document.dispatchEvent(
        new CustomEvent("catalog:loadMore", {
          detail: { loadedBatch, remaining }
        })
      );
    });

    document.addEventListener("catalog:remainingSync", (event) => {
      const nextCount = Number(event.detail && event.detail.remaining);
      if (!Number.isNaN(nextCount) && nextCount >= 0) {
        remaining = nextCount;
        renderRemainingState();
      }
    });
  }

  const newsletterForm = document.getElementById("debitTailNewsletterForm");
  const emailInput = document.getElementById("debitTailNewsletterEmail");
  const feedback = document.getElementById("debitTailNewsletterFeedback");

  if (newsletterForm && emailInput && feedback) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValid) {
        feedback.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      feedback.textContent = "Subscribed to debit updates.";
      emailInput.value = "";

      document.dispatchEvent(
        new CustomEvent("newsletter:subscribe", {
          detail: { email }
        })
      );
    });
  }
});
