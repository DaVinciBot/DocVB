/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

// Éjecté de @docusaurus/theme-classic 3.10.2 (`swizzle --eject`, « safe ») pour
// ajouter les admonitions repliables (`:::tip-` / `:::tip+`, voir
// src/plugins/collapsible-admonitions.ts). Sans la prop `collapsible`, le rendu
// est strictement celui d'origine.

import React, { useId, type ReactNode } from "react";
import clsx from "clsx";
import {
  Collapsible,
  ThemeClassNames,
  useCollapsible,
} from "@docusaurus/theme-common";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { ChevronDown } from "lucide-react";

import type { Props as OriginalProps } from "@theme/Admonition/Layout";
import type { CollapsibleMode } from "../../../plugins/collapsible-admonitions";

import styles from "./styles.module.css";

type Props = OriginalProps & {
  /** Posée par remarkCollapsibleAdmonitions : `:::tip-` / `:::tip+`. */
  readonly collapsible?: CollapsibleMode;
};

function AdmonitionContainer({
  type,
  className,
  children,
  id,
}: Pick<Props, "type" | "className" | "id"> & { children: ReactNode }) {
  return (
    <div
      className={clsx(
        ThemeClassNames.common.admonition,
        ThemeClassNames.common.admonitionType(type),
        styles.admonition,
        className,
      )}
      id={id}
    >
      {children}
    </div>
  );
}

function AdmonitionHeading({ icon, title }: Pick<Props, "icon" | "title">) {
  return (
    <div className={styles.admonitionHeading}>
      <span className={styles.admonitionIcon}>{icon}</span>
      {title}
    </div>
  );
}

function AdmonitionContent({ children }: Pick<Props, "children">) {
  return children ? (
    <div className={styles.admonitionContent}>{children}</div>
  ) : null;
}

/**
 * Même conteneur, même icône et même titre que l'admonition classique ; le
 * titre devient un bouton (Entrée/Espace, `aria-expanded`) qui replie le
 * contenu. L'animation de `Collapsible` est coupée si `prefers-reduced-motion`.
 * Le contenu reste dans le HTML (recherche) et s'imprime déplié (custom.css).
 */
function CollapsibleAdmonition({
  type,
  icon,
  title,
  children,
  className,
  id,
  collapsible,
}: Props & { collapsible: CollapsibleMode }) {
  const { collapsed, toggleCollapsed } = useCollapsible({
    initialState: collapsible === "collapsed",
  });
  // Avant l'hydratation, `Collapsible` n'a pas encore appliqué ses styles :
  // on masque en CSS le contenu replié par défaut pour éviter un flash.
  const isBrowser = useIsBrowser();
  const contentId = useId();

  return (
    <AdmonitionContainer
      type={type}
      id={id}
      className={clsx(
        className,
        "dvb-admonition-collapsible",
        collapsed && "dvb-admonition-collapsible--collapsed",
        collapsed && !isBrowser && "dvb-admonition-collapsible--ssr-collapsed",
      )}
    >
      <button
        type="button"
        className={clsx(styles.admonitionHeading, "dvb-admonition-toggle")}
        aria-expanded={!collapsed}
        aria-controls={contentId}
        onClick={toggleCollapsed}
      >
        <span className={styles.admonitionIcon}>{icon}</span>
        <span className="dvb-admonition-title">{title}</span>
        <ChevronDown aria-hidden="true" className="dvb-admonition-chevron" />
      </button>
      <div id={contentId} className="dvb-admonition-panel">
        <Collapsible collapsed={collapsed} className="dvb-admonition-collapse">
          <div className="dvb-admonition-panel-inner">
            <AdmonitionContent>{children}</AdmonitionContent>
          </div>
        </Collapsible>
      </div>
    </AdmonitionContainer>
  );
}

export default function AdmonitionLayout(props: Props): ReactNode {
  const { type, icon, title, children, className, id, collapsible } = props;
  if (collapsible === "collapsed" || collapsible === "expanded") {
    return <CollapsibleAdmonition {...props} collapsible={collapsible} />;
  }
  return (
    <AdmonitionContainer type={type} className={className} id={id}>
      {title || icon ? <AdmonitionHeading title={title} icon={icon} /> : null}
      <AdmonitionContent>{children}</AdmonitionContent>
    </AdmonitionContainer>
  );
}
