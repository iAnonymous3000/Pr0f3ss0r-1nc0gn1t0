(function () {
  function onReady(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
      return;
    }

    callback();
  }

  function countLabel(count) {
    return count === 1 ? '1 tool' : count + ' tools';
  }

  function normalize(value) {
    // Keep common Wi-Fi spellings equivalent without changing other punctuation.
    return value.toLowerCase()
      .replace(/\bwi[\s\u2010\u2011-]*fi\b/g, 'wifi')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isVisible(element) {
    return !!(element.offsetWidth || element.offsetHeight || element.getClientRects().length);
  }

  function isFullyVisibleInScroller(element) {
    var parent = getScrollableParent(element);
    if (parent) {
      var parentRect = parent.getBoundingClientRect();
      var elementRect = element.getBoundingClientRect();
      return elementRect.left >= parentRect.left &&
        elementRect.right <= parentRect.right &&
        elementRect.top >= parentRect.top &&
        elementRect.bottom <= parentRect.bottom;
    }

    var rect = element.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= window.innerHeight;
  }

  function getScrollableParent(element) {
    var parent = element.parentElement;
    while (parent && parent !== document.body) {
      var style = window.getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflowX + style.overflowY)) {
        return parent;
      }
      parent = parent.parentElement;
    }

    return null;
  }

  function getHashId(link) {
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) !== '#') {
      return '';
    }

    try {
      return decodeURIComponent(href.slice(1));
    } catch (error) {
      return href.slice(1);
    }
  }

  function isTypingTarget(element) {
    if (!element) {
      return false;
    }

    if (element.isContentEditable) {
      return true;
    }

    var tagName = (element.tagName || '').toLowerCase();
    return tagName === 'input' || tagName === 'textarea' || tagName === 'select';
  }

  function initDirectoryScrollSpy() {
    var directoryLinks = Array.prototype.slice.call(document.querySelectorAll('[data-tools-directory-link]'));
    if (!directoryLinks.length) {
      return null;
    }

    var linkItems = directoryLinks.map(function (link) {
      var id = getHashId(link);
      var section = document.getElementById(id);
      if (!section) {
        return null;
      }

      return {
        id: id,
        link: link,
        section: section
      };
    }).filter(Boolean);
    var sections = [];
    var sectionById = new Map();
    var knownIds = new Set();
    var activeId = null;
    var queued = false;
    var suppressScrollspyUntil = 0;
    var intentId = '';

    if (!linkItems.length) {
      return null;
    }

    linkItems.forEach(function (item) {
      if (knownIds.has(item.id)) {
        return;
      }

      knownIds.add(item.id);
      sections.push(item);
      sectionById.set(item.id, item);
    });

    sections.sort(function (left, right) {
      if (left.section === right.section) {
        return 0;
      }

      var relation = left.section.compareDocumentPosition(right.section);
      if (relation & Node.DOCUMENT_POSITION_FOLLOWING) {
        return -1;
      }
      if (relation & Node.DOCUMENT_POSITION_PRECEDING) {
        return 1;
      }

      return 0;
    });

    function revealIfNeeded(id) {
      linkItems.forEach(function (item) {
        if (item.id !== id || !isVisible(item.link) || isFullyVisibleInScroller(item.link)) {
          return;
        }

        var scroller = getScrollableParent(item.link);
        if (!scroller) {
          item.link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          return;
        }

        var scrollerRect = scroller.getBoundingClientRect();
        var linkRect = item.link.getBoundingClientRect();
        if (linkRect.top < scrollerRect.top) {
          scroller.scrollTop -= scrollerRect.top - linkRect.top;
        } else if (linkRect.bottom > scrollerRect.bottom) {
          scroller.scrollTop += linkRect.bottom - scrollerRect.bottom;
        }
      });
    }

    function hasId(id) {
      return !!id && sectionById.has(id);
    }

    function setCurrent(id, options) {
      options = options || {};
      if (id === activeId && !options.reveal) {
        return;
      }

      activeId = id;
      linkItems.forEach(function (candidate) {
        var isCurrent = candidate.id === id;
        candidate.link.classList.toggle('is-current', isCurrent);
        if (isCurrent) {
          candidate.link.setAttribute('aria-current', 'location');
        } else {
          candidate.link.removeAttribute('aria-current');
        }
      });

      if (options.reveal) {
        revealIfNeeded(id);
      }

      document.dispatchEvent(new CustomEvent('tools:category-change', {
        detail: {
          id: id,
          label: (sectionById.get(id) && sectionById.get(id).link.textContent || '').trim(),
          source: options.source || 'scroll'
        }
      }));
    }

    function updateCurrent() {
      var intentItem = intentId ? sectionById.get(intentId) : null;
      if (intentItem && !intentItem.section.hidden) {
        var intentRect = intentItem.section.getBoundingClientRect();
        var intentVisible = intentRect.bottom > 0 && intentRect.top < window.innerHeight;
        if (intentVisible) {
          setCurrent(intentId, { source: 'intent' });
          return;
        }
      }

      if (performance.now() < suppressScrollspyUntil) {
        return;
      }

      var activationOffset = Math.min(window.innerHeight * 0.25, 160);
      var threshold = activationOffset;

      var current = sections[0];

      sections.forEach(function (item) {
        if (!item.section.hidden && item.section.getBoundingClientRect().top <= threshold) {
          current = item;
        }
      });

      setCurrent(current.id, { source: 'scroll' });
    }

    function setIntent(id, source) {
      if (!hasId(id)) {
        intentId = '';
        return false;
      }

      intentId = id;
      setCurrent(id, { reveal: true, source: source || 'intent' });
      suppressScrollspyUntil = performance.now() + 450;
      return true;
    }

    function scheduleUpdate() {
      if (queued) {
        return;
      }

      queued = true;
      window.requestAnimationFrame(function () {
        queued = false;
        updateCurrent();
      });
    }

    linkItems.forEach(function (item) {
      item.link.addEventListener('click', function () {
        setIntent(item.id, 'click');
      });
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    updateCurrent();

    return {
      scheduleUpdate: scheduleUpdate,
      getActiveId: function () {
        return activeId;
      },
      hasId: hasId,
      setIntent: setIntent,
      jumpBy: function (offset) {
        if (!sections.length || !offset) {
          return;
        }

        var currentIndex = sections.findIndex(function (item) {
          return item.id === activeId;
        });
        if (currentIndex < 0) {
          currentIndex = 0;
        }

        var targetIndex = currentIndex + offset;
        if (targetIndex < 0) {
          targetIndex = 0;
        }
        if (targetIndex >= sections.length) {
          targetIndex = sections.length - 1;
        }

        var target = sections[targetIndex];
        if (!target || target.section.hidden) {
          return;
        }

        setIntent(target.id, 'jump');
        target.section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  }

  function getCardMeta(card) {
    return {
      title: normalize(card.getAttribute('data-tool-title') || ''),
      category: normalize(card.getAttribute('data-tool-category') || ''),
      description: normalize(card.getAttribute('data-tool-description') || ''),
      label: normalize(card.getAttribute('data-tool-label') || ''),
      notes: normalize(card.getAttribute('data-tool-notes') || '')
    };
  }

  function scoreCard(meta, terms) {
    return terms.reduce(function (score, term) {
      var termScore = 0;

      if (meta.title.indexOf(term) === 0) {
        termScore += 60;
      } else if (meta.title.indexOf(term) !== -1) {
        termScore += 40;
      }

      if (meta.category.indexOf(term) !== -1) {
        termScore += 28;
      }

      if (meta.label.indexOf(term) !== -1) {
        termScore += 20;
      }

      if (meta.description.indexOf(term) !== -1) {
        termScore += 14;
      }

      // Notes make capabilities searchable without outranking card metadata.
      if (meta.notes.indexOf(term) !== -1) {
        termScore += 4;
      }

      if (!termScore) {
        return -1;
      }

      if (score < 0) {
        return score;
      }

      return score + termScore;
    }, 0);
  }

  onReady(function () {
    var input = document.querySelector('[data-tools-filter-input]');
    if (!input) {
      return;
    }

    var directory = document.querySelector('.tools-content');
    // Capture browse order once, before any query can move cards or categories.
    var groups = Array.from(document.querySelectorAll('[data-tool-group]'), function (group) {
      return {
        element: group,
        grid: group.querySelector('.tools-grid'),
        cards: Array.from(group.querySelectorAll('[data-tool-card]'), function (card) {
          return { element: card, meta: getCardMeta(card) };
        })
      };
    });
    var count = document.querySelector('[data-tools-filter-count]');
    var empty = document.querySelector('[data-tools-filter-empty]');
    var sortMode = document.querySelector('[data-tools-sort-mode]');
    var sortStatus = document.querySelector('[data-tools-sort-status]');
    var rootCategoryPicker = document.querySelector('.tools-category-picker-root');
    var activeState = document.querySelector('[data-tools-active-state]');
    var activeSearch = document.querySelector('[data-tools-active-search]');
    var activeCategory = document.querySelector('[data-tools-active-category]');
    var clearSearchButton = document.querySelector('[data-tools-clear-search]');
    var searchAllLink = document.querySelector('[data-tools-search-all]');
    var searchAllBase = searchAllLink ? searchAllLink.getAttribute('href') : '';
    input.closest('[data-tools-filter-root]').hidden = false;
    var directorySpy = initDirectoryScrollSpy();
    var categoryStateQueued = false;
    var categoryInteracted = false;
    var categoryGateElements = Array.prototype.slice.call(document.querySelectorAll('.tools-intro, .tools-start'));

    function getHashCategoryId() {
      var hash = window.location.hash || '';
      if (hash.charAt(0) !== '#') {
        return '';
      }

      try {
        return decodeURIComponent(hash.slice(1));
      } catch (error) {
        return hash.slice(1);
      }
    }

    if (directorySpy && directorySpy.hasId && directorySpy.setIntent) {
      var initialHashId = getHashCategoryId();
      if (initialHashId && directorySpy.hasId(initialHashId)) {
        categoryInteracted = true;
        directorySpy.setIntent(initialHashId, 'hash');
      }
    }

    function setElementHidden(element, hidden) {
      if (!element) {
        return;
      }

      element.hidden = hidden;
    }

    function updateActiveStateBar() {
      if (!activeState) {
        return;
      }

      var searchQuery = input.value.trim();
      var categoryId = directorySpy && directorySpy.getActiveId ? directorySpy.getActiveId() : '';
      var showCategory = !searchQuery && !!categoryId && (categoryInteracted || hasPassedCategoryGate());

      if (activeSearch) {
        activeSearch.textContent = searchQuery ? 'Search: ' + searchQuery : '';
        setElementHidden(activeSearch, !searchQuery);
      }

      if (activeCategory) {
        var link = showCategory ? document.querySelector('[data-tools-directory-link][href="#' + categoryId + '"]') : null;
        var linkLabel = link ? link.querySelector('span') : null;
        var label = linkLabel ? (linkLabel.textContent || '').replace(/\s+/g, ' ').trim() : '';
        activeCategory.textContent = label ? 'Category: ' + label : '';
        setElementHidden(activeCategory, !showCategory || !label);
      }

      setElementHidden(clearSearchButton, !searchQuery);
      setElementHidden(activeState, !searchQuery && !showCategory);
    }

    function hasPassedCategoryGate() {
      if (!categoryGateElements.length) {
        return true;
      }

      var gateBottom = categoryGateElements.reduce(function (maxBottom, element) {
        if (!isVisible(element)) {
          return maxBottom;
        }

        var rect = element.getBoundingClientRect();
        var bottom = rect.bottom + window.scrollY;
        return Math.max(maxBottom, bottom);
      }, 0);
      var scrollThreshold = Math.max(0, gateBottom - Math.min(window.innerHeight * 0.2, 140));

      return window.scrollY >= scrollThreshold;
    }

    function syncToHashIntent(options) {
      options = options || {};
      if (!directorySpy || !directorySpy.hasId || !directorySpy.setIntent) {
        return false;
      }

      var hashId = getHashCategoryId();
      if (!hashId || !directorySpy.hasId(hashId)) {
        return false;
      }

      directorySpy.setIntent(hashId, options.source || 'hash');
      var targetSection = document.getElementById(hashId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: options.smooth ? 'smooth' : 'auto',
          block: 'start'
        });
      }

      categoryInteracted = true;
      return true;
    }

    function clearSearchAndSync(options) {
      input.value = '';
      input.focus();
      applyFilter();
      syncToHashIntent(options || { source: 'clear', smooth: false });
    }

    function scheduleActiveStateUpdate() {
      if (categoryStateQueued) {
        return;
      }

      categoryStateQueued = true;
      window.requestAnimationFrame(function () {
        categoryStateQueued = false;
        updateActiveStateBar();
      });
    }

    // Keep keyboard and screen-reader order identical to the visual grid.
    function placeInOrder(parent, items) {
      items.forEach(function (item, index) {
        var current = parent.children[index];
        if (current !== item.element) {
          parent.insertBefore(item.element, current);
        }
      });
    }

    function applyFilter() {
      var terms = normalize(input.value).split(' ').filter(Boolean);
      var isFiltering = terms.length > 0;
      var activeSort = sortMode ? sortMode.value : 'relevance';
      var visibleCount = 0;
      var orderedGroups = groups.slice();

      document.body.classList.toggle('tools-filter-active', isFiltering);

      groups.forEach(function (group) {
        group.score = -1;
        var orderedCards = group.cards.slice();
        orderedCards.forEach(function (card) {
          card.score = isFiltering ? scoreCard(card.meta, terms) : 0;
          card.element.hidden = card.score < 0;
          if (!card.element.hidden) visibleCount += 1;
          group.score = Math.max(group.score, card.score);
        });

        group.element.hidden = group.score < 0;
        if (isFiltering) {
          orderedCards.sort(function (left, right) {
            return activeSort === 'az' ? left.meta.title.localeCompare(right.meta.title) : right.score - left.score;
          });
        }
        placeInOrder(group.grid, orderedCards);
      });

      if (directory) {
        if (isFiltering && activeSort === 'relevance') {
          orderedGroups.sort(function (left, right) { return right.score - left.score; });
        }
        placeInOrder(directory, orderedGroups);
      }

      if (count) {
        count.textContent = countLabel(visibleCount);
      }

      if (empty) {
        empty.hidden = visibleCount !== 0;
      }
      if (searchAllLink) {
        var searchAllQuery = input.value.trim();
        searchAllLink.setAttribute('href', searchAllQuery ? searchAllBase + '?q=' + encodeURIComponent(searchAllQuery) : searchAllBase);
      }
      if (sortStatus) {
        if (!isFiltering) {
          sortStatus.textContent = 'Browse order';
        } else if (activeSort === 'az') {
          sortStatus.textContent = directory ? 'Results sorted by name within each category' : 'Results sorted by name (A-Z)';
        } else {
          sortStatus.textContent = 'Results sorted by relevance';
        }
      }

      if (directorySpy && directorySpy.scheduleUpdate) {
        directorySpy.scheduleUpdate();
      }

      updateActiveStateBar();
    }

    input.addEventListener('input', applyFilter);
    if (sortMode) {
      sortMode.addEventListener('change', applyFilter);
    }
    if (rootCategoryPicker) {
      rootCategoryPicker.addEventListener('click', function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link) {
          return;
        }

        rootCategoryPicker.open = false;
      });
    }
    if (clearSearchButton) {
      clearSearchButton.addEventListener('click', function () {
        clearSearchAndSync({ source: 'clear', smooth: false });
      });
    }
    document.addEventListener('tools:category-change', function (event) {
      if (event && event.detail && event.detail.source === 'click') {
        categoryInteracted = true;
      }

      updateActiveStateBar();
    });
    window.addEventListener('hashchange', function () {
      var handled = syncToHashIntent({ source: 'hash', smooth: true });
      categoryInteracted = handled || !!window.location.hash;
      scheduleActiveStateUpdate();
    });
    window.addEventListener('scroll', scheduleActiveStateUpdate, { passive: true });
    window.addEventListener('resize', scheduleActiveStateUpdate);
    document.addEventListener('keydown', function (event) {
      if (!input) {
        return;
      }

      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isTypingTarget(event.target)) {
        event.preventDefault();
        input.focus();
        input.select();
        return;
      }

      if (event.key === 'Escape' && document.activeElement === input && input.value) {
        event.preventDefault();
        clearSearchAndSync({ source: 'escape', smooth: false });
        return;
      }

    });

    if (!input.value) {
      var initialQuery = '';
      try {
        initialQuery = new URLSearchParams(window.location.search).get('q') || '';
      } catch (error) {
        initialQuery = '';
      }

      if (initialQuery) {
        input.value = initialQuery;
      }
    }

    applyFilter();
  });
})();
