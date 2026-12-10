import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Item, ItemType, Loadout, EquipSlot } from '../../types';
import { formatItemTypeName, formatSlotName } from '../../utils/formatters';
import { loadoutService } from '../../services/loadout/loadoutService';
import { useScale } from '../layout/ScaleContext';
import {
  applySlotHoverBright,
  collectPairedHoverTargets,
  clearSlotHoverBright,
  ensureSlotHoverBrightPointerGuard,
  releaseSlotHoverBright,
} from '../../utils/hoverBright';
import ItemNameText from './ItemNameText';
import RequirementsBlock from './RequirementsBlock';
import StatLines from './StatLines';
import AbilitiesBuffsBlock from './AbilitiesBuffsBlock';
import TalismanSlotsBlock from './TalismanSlotsBlock';
import SetBonusesBlock from './SetBonusesBlock';
import CostBlock from './CostBlock';
import { realmForCareer } from '../../constants/costRules';
// Eligibility rules handled by loadoutService now; remove local career/weapon rule imports

interface TooltipProps {
  children: React.ReactNode;
  item: Item | null;
  className?: string;
  isTalismanTooltip?: boolean;
  loadoutId?: string; // ensure tooltip rules are evaluated against this loadout (A/B)
  // Dual tooltip context
  side?: 'A' | 'B';
  slot?: EquipSlot;
  talismanIndex?: number;
  /** Hover vs tap-to-toggle vs disabled. Defaults to hover. */
  interaction?: 'hover' | 'tap' | 'none';
  /** Optional: open the item picker from a tap details overlay. */
  onRequestChange?: () => void;
}

export default function Tooltip({ children, item, className = '', isTalismanTooltip = false, loadoutId, side, slot, talismanIndex, interaction, onRequestChange }: TooltipProps) {
  const uiScale = useScale();
  const resolvedInteraction = interaction ?? 'hover';
  const tapMode = resolvedInteraction === 'tap';
  const hoverMode = resolvedInteraction === 'hover';
  const showMirror = hoverMode;
  // Use a fixed width so item tooltips are consistently sized
  const TOOLTIP_WIDTH = 320;
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mirrorVisible, setMirrorVisible] = useState(false);
  const [mirrorPosition, setMirrorPosition] = useState({ x: 0, y: 0 });
  const [detailedItem, setDetailedItem] = useState<Item | null>(null);
  const [otherDetailedItem, setOtherDetailedItem] = useState<Item | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [isLoadingOtherDetails, setIsLoadingOtherDetails] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const mirrorTooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const hoverOwnerRef = useRef<object>({});

  // Resolve the loadout we should evaluate against (A/B aware)
  const getEffectiveLoadout = (): Loadout | null => {
    if (loadoutId) {
      const list = loadoutService.getAllLoadouts();
      const found = list.find((l) => l.id === loadoutId) || null;
      if (found) return found as Loadout;
    }
    return loadoutService.getCurrentLoadout();
  };


  const getEquippedSetItemsCountForLoadout = (setId: string): number => {
    const lo = getEffectiveLoadout();
    if (!lo) return 0;
    let count = 0;
    Object.values(lo.items).forEach(loadoutItem => {
      const i = loadoutItem.item;
      if (i && i.itemSet) {
        const id = String(i.itemSet.id || i.itemSet.name);
        if (id === setId) {
        const levelEligible = !i.levelRequirement || i.levelRequirement <= lo.level;
        const renownEligible = !i.renownRankRequirement || i.renownRankRequirement <= lo.renownRank;
        if (levelEligible && renownEligible) count++;
        }
      }
    });
    return count;
  };

  // Mirror helpers bound to a specific loadout
  const getEquippedSetItemsCountForSpecificLoadout = (setId: string, lo: Loadout | null): number => {
    if (!lo) return 0;
    let count = 0;
    Object.values(lo.items).forEach(loadoutItem => {
      const i = loadoutItem.item;
      if (i && i.itemSet) {
        const id = String(i.itemSet.id || i.itemSet.name);
        if (id === setId) {
        const levelEligible = !i.levelRequirement || i.levelRequirement <= lo.level;
        const renownEligible = !i.renownRankRequirement || i.renownRankRequirement <= lo.renownRank;
        if (levelEligible && renownEligible) count++;
        }
      }
    });
    return count;
  };


  // Build invalid reasons list for an item against current loadout and slot
  // Eligibility now delegated to service

  // Presentational blocks moved to separate components

  const renderTooltipContent = (targetItem: Item, eligible: boolean, equippedCountGetter: (setId: string, setName: string) => number) => (
    <>
      {/* 1. Item Name */}
  <div className="mb-1"><ItemNameText item={targetItem} /></div>

      {/* 2. Item Description */}
      {targetItem.description && (
        <div className="mb-2">
          <p className="text-xs text-gray-400 italic leading-tight">{targetItem.description}</p>
        </div>
      )}

      {/* 3. Item Info (slot, type, iLvl) */}
      <div className="mb-2">
        <div className={`text-xs space-y-0.5 text-gray-200`}>
          <div>Slot: {formatSlotName(targetItem.slot)}</div>
          <div>Type: {formatItemTypeName(targetItem.type)}</div>
          {targetItem.itemLevel > 0 && <div>Item Level: {targetItem.itemLevel}</div>}
          {targetItem.uniqueEquipped && <div>Unique-Equipped</div>}
        </div>
      </div>

      {/* 4. Item Stats (armor, dps, speed, stats) */}
      <div className="mb-2"><StatLines item={targetItem} eligible={true} /></div>

      {/* 5. Item Talismans */}
      {!isTalismanTooltip && (
        <TalismanSlotsBlock item={targetItem} />
      )}

      {/* 6. Requirements (moved directly after talismans) */}
      <div className="mb-2"><RequirementsBlock item={targetItem} eligible={true} /></div>

      {/* 7. Item Set and Set Bonuses */}
      <SetBonusesBlock item={targetItem} eligible={true} getEquippedCount={equippedCountGetter} />

      {/* 8. Abilities and Buffs (moved after set section) */}
      <AbilitiesBuffsBlock item={targetItem} eligible={eligible} />
      {/* Red summary removed; rule-specific reasons render below when present */}
    </>
  );

  const fetchDetailsIfNeeded = (target: Item | null) => {
    if (!target) return;
    const needsDetails = !target.abilities?.some(a => a.description) || !target.buffs?.some(b => b.description);
    const hasCorrectDetails = detailedItem && detailedItem.id === target.id;
    if (needsDetails && !hasCorrectDetails && !isLoadingDetails) {
      setIsLoadingDetails(true);
      loadoutService.getItemWithDetails(target.id)
        .then(fullItem => {
          setDetailedItem(fullItem);
        })
        .catch(error => {
          console.error('Failed to fetch item details for tooltip:', error);
        })
        .finally(() => {
          setIsLoadingDetails(false);
        });
    }
  };

  const openAtAnchor = (rect: DOMRect) => {
    const margin = 10;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const estimatedTooltipWidth = TOOLTIP_WIDTH;
    const estimatedTooltipHeight = 200;
    let x = rect.right + margin;
    let y = rect.top;
    if (x + estimatedTooltipWidth > viewportWidth) {
      x = rect.left - estimatedTooltipWidth - margin;
    }
    if (y + estimatedTooltipHeight > viewportHeight) {
      y = viewportHeight - estimatedTooltipHeight - margin;
    }
    if (y < 0) y = margin;
    if (x < 0) x = margin;
    else if (x + estimatedTooltipWidth > viewportWidth) {
      x = viewportWidth - estimatedTooltipWidth - margin;
    }
    setPosition({ x, y });
  };

  const handleMouseEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hoverMode) return;
    if (!item) return;

    fetchDetailsIfNeeded(item);
    const rect = e.currentTarget.getBoundingClientRect();
    openAtAnchor(rect);
    setIsVisible(true);

    // Clear every leftover slot highlight, then light this trigger and its A/B mirror.
    // Do not rely on a previous mouseleave — ScaleToFit transforms can skip it.
    const pairTargets = collectPairedHoverTargets({
      trigger: triggerRef.current,
      talismanIndex,
      side,
      slot,
      queryAnchor: (key) => document.querySelector(`[data-anchor-key="${key}"]`),
    });
    applySlotHoverBright(hoverOwnerRef.current, pairTargets);

    // Compute and show mirror tooltip over opposite side's corresponding slot/talisman (if available)
    try {
      if (showMirror && side && slot) {
        const otherSide = side === 'A' ? 'B' : 'A';
        // Use the exact same anchor element type by querying the Tooltip trigger wrapper via data-anchor-key
        const otherAnchorKey = `${otherSide}:${slot}${typeof talismanIndex === 'number' ? `:t${talismanIndex}` : ''}`;
        const targetEl = document.querySelector(`[data-anchor-key="${otherAnchorKey}"]`) as HTMLElement | null;
        const otherLo = loadoutService.getLoadoutForSide(otherSide);
        let otherItem: Item | null = null;
        if (otherLo) {
          const data = otherLo.items[slot as EquipSlot];
          otherItem = typeof talismanIndex === 'number' ? (data?.talismans?.[talismanIndex] || null) : (data?.item || null);
        }

        if (targetEl && otherItem) {
          const tRect = targetEl.getBoundingClientRect();
          const margin2 = 10;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const estW = 320;
          const estH = 200;
          let mx = tRect.right + margin2;
          let my = tRect.top;
          if (mx + estW > vw) mx = tRect.left - estW - margin2;
          if (my + estH > vh) my = vh - estH - margin2;
          if (mx < margin2) mx = margin2;
          if (my < margin2) my = margin2;
          setMirrorPosition({ x: mx, y: my });
          setMirrorVisible(true);

          // After mirror tooltip is rendered, fine-tune position with actual dimensions
          setTimeout(() => {
            if (!mirrorTooltipRef.current) return;
            const tipRect = mirrorTooltipRef.current.getBoundingClientRect();
            const m = 10;
            let nx = tRect.right + m;
            let ny = tRect.top;
            if (nx + tipRect.width > window.innerWidth) {
              nx = tRect.left - tipRect.width - m;
            }
            if (ny + tipRect.height > window.innerHeight) {
              ny = window.innerHeight - tipRect.height - m;
            }
            if (nx < m) nx = m;
            if (ny < m) ny = m;
            setMirrorPosition({ x: nx, y: ny });
          }, 10);

          // Fetch other item details if needed
          const needsOtherDetails = !otherItem.abilities?.some(a => a.description) || !otherItem.buffs?.some(b => b.description);
          const hasOtherDetails = otherDetailedItem && otherDetailedItem.id === otherItem.id;
          if (needsOtherDetails && !hasOtherDetails && !isLoadingOtherDetails) {
            setIsLoadingOtherDetails(true);
            loadoutService.getItemWithDetails(otherItem.id)
              .then(full => setOtherDetailedItem(full))
              .catch(err => console.error('Failed to fetch other item details for mirror tooltip:', err))
              .finally(() => setIsLoadingOtherDetails(false));
          }
        } else {
          setMirrorVisible(false);
        }
      } else {
        setMirrorVisible(false);
      }
    } catch {
      setMirrorVisible(false);
    }

    // After tooltip is rendered, fine-tune position with actual dimensions
    setTimeout(() => {
      if (tooltipRef.current) {
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const actualTooltipWidth = tooltipRect.width;
        const actualTooltipHeight = tooltipRect.height;
        const estimatedTooltipWidth = TOOLTIP_WIDTH;
        const estimatedTooltipHeight = 200;
        const margin = 10;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Only adjust if there's a significant difference in dimensions
        const widthDiff = Math.abs(actualTooltipWidth - estimatedTooltipWidth);
        const heightDiff = Math.abs(actualTooltipHeight - estimatedTooltipHeight);

        if (widthDiff > 20 || heightDiff > 20) {
          let newX = rect.right + margin;
          let newY = rect.top;
          if (newX + actualTooltipWidth > viewportWidth) {
            newX = rect.left - actualTooltipWidth - margin;
          }
          if (newY + actualTooltipHeight > viewportHeight) {
            newY = viewportHeight - actualTooltipHeight - margin;
          }
          if (newY < 0) {
            newY = margin;
          }
          if (newX < 0) {
            newX = margin;
          } else if (newX + actualTooltipWidth > viewportWidth) {
            newX = viewportWidth - actualTooltipWidth - margin;
          }
          setPosition({ x: newX, y: newY });
        }
      }
    }, 10);
  };

  const handleMouseLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hoverMode) return;
    setIsVisible(false);
    setMirrorVisible(false);
    releaseSlotHoverBright(hoverOwnerRef.current, triggerRef.current, e.relatedTarget);
  };

  const closeDetails = () => {
    setIsVisible(false);
    setMirrorVisible(false);
    releaseSlotHoverBright(hoverOwnerRef.current, triggerRef.current);
  };

  const handleTriggerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tapMode || !item) return;
    e.preventDefault();
    e.stopPropagation();
    if (isVisible) {
      closeDetails();
      return;
    }
    fetchDetailsIfNeeded(item);
    if (triggerRef.current) openAtAnchor(triggerRef.current.getBoundingClientRect());
    setIsVisible(true);
  };

  useEffect(() => {
    ensureSlotHoverBrightPointerGuard();
    const owner = hoverOwnerRef.current;
    return () => {
      clearSlotHoverBright(owner);
    };
  }, []);

  useEffect(() => {
    if (!item) {
      releaseSlotHoverBright(hoverOwnerRef.current, triggerRef.current);
    }
  }, [item]);

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (tooltipRef.current && tooltipRef.current.contains(target)) return;
      if (triggerRef.current && triggerRef.current.contains(target)) return;
      closeDetails();
    };

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isVisible]);

  // Reflow tooltip positions on scroll/resize while visible to keep anchors accurate under transforms
  useEffect(() => {
    if (!isVisible) return;
    const updatePositions = () => {
      try {
        if (triggerRef.current && tooltipRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          const tipRect = tooltipRef.current.getBoundingClientRect();
          const m = 10;
          let x = rect.right + m;
          let y = rect.top;
          if (x + tipRect.width > window.innerWidth) x = rect.left - tipRect.width - m;
          if (y + tipRect.height > window.innerHeight) y = window.innerHeight - tipRect.height - m;
          if (x < m) x = m;
          if (y < m) y = m;
          setPosition((prev) => (Math.abs(prev.x - x) < 0.5 && Math.abs(prev.y - y) < 0.5 ? prev : { x, y }));
        }
        if (mirrorVisible && mirrorTooltipRef.current && side && slot) {
          const otherSide = side === 'A' ? 'B' : 'A';
          const otherAnchorKey = `${otherSide}:${slot}${typeof talismanIndex === 'number' ? `:t${talismanIndex}` : ''}`;
          const targetEl = document.querySelector(`[data-anchor-key="${otherAnchorKey}"]`) as HTMLElement | null;
          if (targetEl) {
            const tRect = targetEl.getBoundingClientRect();
            const mtRect = mirrorTooltipRef.current.getBoundingClientRect();
            const m2 = 10;
            let mx = tRect.right + m2;
            let my = tRect.top;
            if (mx + mtRect.width > window.innerWidth) mx = tRect.left - mtRect.width - m2;
            if (my + mtRect.height > window.innerHeight) my = window.innerHeight - mtRect.height - m2;
            if (mx < m2) mx = m2;
            if (my < m2) my = m2;
            setMirrorPosition((prev) => (Math.abs(prev.x - mx) < 0.5 && Math.abs(prev.y - my) < 0.5 ? prev : { x: mx, y: my }));
          }
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener('scroll', updatePositions, true);
    window.addEventListener('resize', updatePositions);
    updatePositions();
    return () => {
      window.removeEventListener('scroll', updatePositions, true);
      window.removeEventListener('resize', updatePositions);
    };
  }, [isVisible, mirrorVisible, side, slot, talismanIndex]);

  // no-op: removed local talisman renderer in favor of shared renderers

  if (!item) {
    return <div className={className}>{children}</div>;
  }

  // Use detailed item data if available, otherwise use the provided item
  // Merge detailed item data with original item to preserve talismans
  const displayItem = detailedItem ? { ...item, ...detailedItem } : item;
  // Resolve opposite side item (for mirror tooltip)
  const otherItemBase = (() => {
    if (!side || !slot) return null;
    const otherSide = side === 'A' ? 'B' : 'A';
    const otherLo = loadoutService.getLoadoutForSide(otherSide);
    if (!otherLo) return null;
    const data = otherLo.items[slot as EquipSlot];
    const oi = typeof talismanIndex === 'number'
      ? (data?.talismans?.[talismanIndex] || null)
      // For main item mirror tooltip, attach the slotted talismans so they render
      : (data?.item ? ({ ...data.item, talismans: data?.talismans }) : null);
    return oi;
  })();
  const otherDisplayItem = otherDetailedItem && otherItemBase && otherDetailedItem.id === otherItemBase.id
    ? { ...otherItemBase, ...otherDetailedItem }
    : otherItemBase;
  const otherLoadoutCtx = side ? loadoutService.getLoadoutForSide(side === 'A' ? 'B' : 'A') : null;
  const itemInvalidReasons = isTalismanTooltip
    ? loadoutService.getTalismanEligibility(slot as EquipSlot, talismanIndex ?? 0, displayItem, getEffectiveLoadout()?.id).reasons
    : loadoutService.getItemEligibility(slot as EquipSlot, displayItem, getEffectiveLoadout()?.id).reasons;
  const itemEligible = (itemInvalidReasons.length === 0);

  const otherInvalidReasons = isTalismanTooltip
    ? loadoutService.getTalismanEligibility(slot as EquipSlot, talismanIndex ?? 0, otherDisplayItem, otherLoadoutCtx?.id).reasons
    : loadoutService.getItemEligibility(slot as EquipSlot, otherDisplayItem, otherLoadoutCtx?.id).reasons;
  const otherEligible = (otherInvalidReasons.length === 0);

  // For item tooltips, filter duplicate talismans so later duplicates render as empty slots.
  const filterDupeTalismans = (it: Item | null): Item | null => {
    if (!it || !Array.isArray(it.talismans) || it.talismans.length === 0) return it;
    const seen = new Set<string>();
    const filtered = it.talismans.map((t) => {
      if (!t || !t.id) return t;
      if (seen.has(t.id)) return null;
      seen.add(t.id);
      return t;
    });
    return { ...it, talismans: filtered };
  };

  const renderItemForTooltip = isTalismanTooltip ? displayItem : filterDupeTalismans(displayItem);
  const renderOtherItemForTooltip = isTalismanTooltip ? otherDisplayItem : filterDupeTalismans(otherDisplayItem);

  return (
    <>
      <div
        ref={triggerRef}
        className={className}
        data-anchor-key={side && slot ? `${side}:${slot}${typeof talismanIndex === 'number' ? `:t${talismanIndex}` : ''}` : undefined}
        onPointerEnter={hoverMode ? handleMouseEnter : undefined}
        onPointerLeave={hoverMode ? handleMouseLeave : undefined}
        onClick={tapMode ? handleTriggerClick : undefined}
      >
        {children}
      </div>

      {isVisible && tapMode && createPortal(
        <div
          className="fixed inset-0 z-[10990] bg-black/50"
          onClick={closeDetails}
          aria-hidden="true"
        />,
        document.body
      )}

      {isVisible && createPortal(
        <div
          ref={tooltipRef}
          className={`tooltip-surface fixed z-[11000] bg-gray-900 dark:bg-gray-800 text-white rounded-lg shadow-lg border border-gray-700 dark:border-gray-600 p-2 ${tapMode ? 'pointer-events-auto' : 'pointer-events-none'}`}
          style={tapMode ? {
            left: '50%',
            top: '50%',
            width: Math.min(TOOLTIP_WIDTH, window.innerWidth - 24),
            maxWidth: TOOLTIP_WIDTH,
            maxHeight: 'min(80vh, 640px)',
            overflowY: 'auto',
            transform: 'translate(-50%, -50%)',
          } : {
            left: position.x,
            top: position.y,
            width: TOOLTIP_WIDTH,
            maxWidth: TOOLTIP_WIDTH,
            transform: `scale(${uiScale})`,
            transformOrigin: 'top left',
          }}
        >
          {tapMode && (
            <div className="flex items-center justify-end gap-2 mb-2">
              {onRequestChange && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeDetails();
                    onRequestChange();
                  }}
                >
                  Change
                </button>
              )}
              <button
                type="button"
                className="modal-close-btn hover:bg-gray-700 rounded-full w-11 h-11 flex items-center justify-center"
                aria-label="Close item details"
                onClick={(e) => {
                  e.stopPropagation();
                  closeDetails();
                }}
              >
                ✕
              </button>
            </div>
          )}
          {renderItemForTooltip && (
            <>
              {renderTooltipContent(renderItemForTooltip, itemEligible, (setId: string) => getEquippedSetItemsCountForLoadout(setId))}
              {!itemEligible && itemInvalidReasons.length > 0 && (
                <div className="mt-2 pt-1 border-t border-red-600/50 text-red-400 text-xs">
                  <div className="font-semibold mb-0.5">🛇 Invalid for current loadout</div>
                  <ul className="list-disc list-inside space-y-0.5">
                    {itemInvalidReasons.map((r, i) => (<li key={i}>{r}</li>))}
                  </ul>
                </div>
              )}
              <CostBlock
                itemId={renderItemForTooltip.id}
                isTalisman={isTalismanTooltip || renderItemForTooltip.type === ItemType.ENHANCEMENT}
                realm={realmForCareer(getEffectiveLoadout()?.career)}
                career={getEffectiveLoadout()?.career ?? null}
              />
            </>
          )}
        </div>,
        document.body
      )}

      {/* Mirror tooltip over opposite side slot/talisman */}
      {isVisible && showMirror && mirrorVisible && renderOtherItemForTooltip && createPortal(
        <div
          ref={mirrorTooltipRef}
          className={`tooltip-surface fixed z-[10990] bg-gray-900 dark:bg-gray-800 text-white rounded-lg shadow-lg border border-gray-700 dark:border-gray-600 p-2 pointer-events-none`}
          style={{ left: mirrorPosition.x, top: mirrorPosition.y, width: TOOLTIP_WIDTH, maxWidth: TOOLTIP_WIDTH, transform: `scale(${uiScale})`, transformOrigin: 'top left' }}
        >
          {renderTooltipContent(renderOtherItemForTooltip, otherEligible, (setId: string) => {
            const otherLoCtx = side ? loadoutService.getLoadoutForSide(side === 'A' ? 'B' : 'A') : null;
            return getEquippedSetItemsCountForSpecificLoadout(setId, otherLoCtx);
       })}
          {!otherEligible && otherInvalidReasons.length > 0 && (
            <div className="mt-2 pt-1 border-t border-red-600/50 text-red-400 text-xs">
              <div className="font-semibold mb-0.5">🛇 Invalid for current loadout</div>
              <ul className="list-disc list-inside space-y-0.5">
                {otherInvalidReasons.map((r, i) => (<li key={i}>{r}</li>))}
              </ul>
            </div>
          )}
          <CostBlock
            itemId={renderOtherItemForTooltip.id}
            isTalisman={isTalismanTooltip || renderOtherItemForTooltip.type === ItemType.ENHANCEMENT}
            realm={realmForCareer((side ? loadoutService.getLoadoutForSide(side === 'A' ? 'B' : 'A') : null)?.career)}
            career={(side ? loadoutService.getLoadoutForSide(side === 'A' ? 'B' : 'A') : null)?.career ?? null}
          />
        </div>,
        document.body
      )}
    </>
  );
}
