import { Fragment } from "react";
import { Avatar, Bar, Cancel, Count, Option, Select, Tag, Text, Window } from "./BentoUi";

/** Launch setup: the choice moves to one campaign per country. */
export function LaunchPicture() {
  return (
    <>
      <Window x={39} w={399} h={346.5} scale={1.05} />
      <Text x={64} y={92} size={15.75} strong>
        Markets &amp; Budget
      </Text>
      <Text x={64} y={115} size={11.03} muted>
        Choose how campaigns are structured
      </Text>

      <Option y={142} h={82} on />
      <Text x={114} y={169.5} size={13.65} strong>
        One campaign, all countries
      </Text>
      <Text x={114} y={191} size={11.03} muted>
        Shared budget across all storefronts
      </Text>

      <Option y={236} h={118} />
      <Text x={114} y={263.5} size={13.65} strong>
        Campaign per country
      </Text>
      <Text x={114} y={285} size={11.03} muted>
        Own budget and bids per storefront
      </Text>
      {[
        { code: "US", x: 114 },
        { code: "GB", x: 157 },
        { code: "DE", x: 202 },
        { code: "FR", x: 244 },
        { code: "JP", x: 285 },
      ].map(({ code, x }, i) => (
        <Tag key={code} x={x} y={319.55} scale={1.05} delay={0.3 + i / 10} pop>
          {code}
        </Tag>
      ))}
    </>
  );
}

const RANKS = [
  { name: "solitaire", rank: [3, 2], vol: 74, auction: [42, 50], w: 35.2, y: 175 },
  { name: "klondike solitaire", rank: [1, 1], vol: 68, auction: [57, 66], w: 33.2, y: 225 },
  { name: "card games offline", rank: [12, 4], vol: 55, auction: [18, 36], w: 40.2, y: 276 },
  { name: "spider solitaire", rank: [7, 3], vol: 61, auction: [31, 44], w: 35.2, y: 326 },
];

/** Organic ranks climb while the auction share grows. */
export function RankPicture() {
  return (
    <>
      <Window x={93} w={506} h={374} scale={1.1} />
      <Text x={119} y={86.5} size={15.4} strong>
        Solitaire Voyage
      </Text>
      <Text x={262} y={88.5} size={12.1} muted>
        United States
      </Text>
      <Text x={119} y={130} size={11} muted>
        Keyword
      </Text>
      <Text x={267} y={130} size={11} muted>
        Rank
      </Text>
      <Text x={324} y={130} size={11} muted>
        Vol.
      </Text>
      <Text x={377} y={130} size={11} muted>
        Auction
      </Text>

      {RANKS.map(({ name, rank, vol, auction, w, y }, i) => {
        const delay = i / 10;
        // ranks that are already at the top are green from the start
        const top = rank[0] <= 3;
        return (
          <Fragment key={name}>
            <Text x={119} y={y} size={12.65} strong delay={delay}>
              {name}
            </Text>
            <Tag
              x={267}
              y={y - 0.9}
              w={w}
              scale={1.1}
              delay={delay}
              tone={top ? "success" : "muted"}
              then="success"
            >
              <Count from={rank[0]} to={rank[1]} prefix="#" />
            </Tag>
            <Text x={324} y={y + 1} size={12.65} delay={delay}>
              {vol}
            </Text>
            <Bar x={377} y={y + 0.75} w={52.8} h={5.5} from={auction[0]} to={auction[1]} delay={delay} />
            <Text x={441} y={y + 0.5} size={12.1} delay={delay}>
              <Count from={auction[0]} to={auction[1]} suffix="%" />
            </Text>
          </Fragment>
        );
      })}
    </>
  );
}

type Member = {
  initials: string;
  tone: "accent" | "success" | "warning" | "neutral";
  name: string;
  mail: string;
  role: string | [string, string];
  access: string | [string, string];
  pending?: boolean;
};

const TEAM: Member[] = [
  { initials: "AM", tone: "accent", name: "Alex Morgan", mail: "alex@company.com", role: ["Member", "Admin"], access: "All apps" },
  { initials: "SR", tone: "success", name: "Sam Rivera", mail: "sam@company.com", role: ["Viewer", "Member"], access: ["All apps", "Single app"] },
  { initials: "JL", tone: "warning", name: "Jordan Lee", mail: "jordan@company.com", role: "Member", access: ["Single app", "All apps"] },
  { initials: "TK", tone: "neutral", name: "Taylor Kim", mail: "taylor@company.com", role: "Admin", access: "All apps", pending: true },
];

/** Roles and app access get changed, the pending invite is accepted. */
export function RolesPicture() {
  return (
    <>
      <Window x={26} w={640} h={340} />
      <Text x={50} y={80.5} size={10} muted>
        User
      </Text>
      <Text x={230} y={80.5} size={10} muted>
        Role
      </Text>
      <Text x={358} y={80.5} size={10} muted>
        App access
      </Text>
      <Text x={498} y={80.5} size={10} muted>
        Status
      </Text>

      {TEAM.map((person, i) => {
        const y = 130 + i * 58;
        const delay = i / 10;
        return (
          <Fragment key={person.name}>
            <Avatar x={50} y={y} delay={delay} tone={person.tone}>
              {person.initials}
            </Avatar>
            <Text x={94} y={y - 8} size={11.5} strong delay={delay}>
              {person.name}
            </Text>
            <Text x={94} y={y + 9.5} size={10} muted delay={delay}>
              {person.mail}
            </Text>
            <Select x={230} y={y + 2} w={116} delay={delay}>
              {person.role}
            </Select>
            <Select x={358} y={y + 2} w={124} delay={delay}>
              {person.access}
            </Select>
            {person.pending ? (
              <Tag x={498} y={y} w={61} nextW={52} delay={delay} tone="warning" then="success">
                {["Pending", "Active"]}
              </Tag>
            ) : (
              <Tag x={498} y={y} w={52} delay={delay} tone="success">
                Active
              </Tag>
            )}
          </Fragment>
        );
      })}
    </>
  );
}

/** A custom product page split test finishes and picks its winner. */
export function ExperimentPicture() {
  return (
    <>
      <Window x={48} w={380} h={340} />
      <Text x={72} y={80.5} size={10} muted>
        Ad group
      </Text>
      <Text x={232} y={80.5} size={10} muted>
        Status
      </Text>
      <Text x={340} y={80.5} size={10} muted>
        Installs
      </Text>

      {[
        { name: "Brand", mode: "Exact match", installs: [412, 447], y: 131 },
        { name: "CPP A", mode: "A/B Split, 50 / 50", installs: [388, 402], y: 193, ends: "Stopped", nextW: 63 },
        { name: "CPP B", mode: "A/B Split, 50 / 50", installs: [436, 521], y: 254.5, ends: "Winner", nextW: 55 },
        { name: "Core", mode: "Rotation", installs: [275, 291], y: 316 },
      ].map(({ name, mode, installs, y, ends, nextW }, i) => {
        const delay = i / 10;
        return (
          <Fragment key={name}>
            <Text x={72} y={y - 7} size={11.5} strong delay={delay}>
              Solitaire Voyage / {name}
            </Text>
            <Text x={72} y={y + 12.5} size={10} muted delay={delay}>
              {mode}
            </Text>
            {ends ? (
              <Tag
                x={232}
                y={y}
                w={90}
                nextW={nextW}
                delay={delay}
                then={ends === "Winner" ? "success" : undefined}
              >
                {["In experiment", ends]}
              </Tag>
            ) : (
              <Tag x={232} y={y} w={62} delay={delay} tone="success">
                Running
              </Tag>
            )}
            <Text x={340} y={y + 1.5} size={12} strong delay={delay}>
              <Count from={installs[0]} to={installs[1]} />
            </Text>
          </Fragment>
        );
      })}
    </>
  );
}

/** Bulk jobs move on: the first one is done, the queued one starts. */
export function BulkPicture() {
  return (
    <>
      <Window x={26} w={640} h={340} />
      <Text x={50} y={82} size={14} strong>
        Active tasks
      </Text>
      <Text x={150} y={83} size={11} muted>
        3 tasks
      </Text>

      <Tag x={50} y={129}>
        Launch
      </Tag>
      <Text x={118} y={129} size={11.5}>
        Launching 6 campaigns
      </Text>
      <Bar x={356} y={129.5} w={100} from={83} to={100} />
      <Text x={466} y={129.5} size={10} muted>
        <Count from={5} to={6} suffix="/6" />
      </Text>
      <Cancel x={498} y={129} phase="out" />
      <Tag x={498} y={129} tone="success" phase="in">
        Done
      </Tag>

      <Tag x={50} y={175} delay={0.1}>
        Bulk
      </Tag>
      <Text x={118} y={175} size={11.5} delay={0.1}>
        Bid change for 48 keyword(s)
      </Text>
      <Text x={356} y={175.5} size={10.5} muted phase="out">
        Queued
      </Text>
      <Bar x={356} y={176} w={100} from={0} to={66} delay={0.45} phase="in" />
      <Text x={466} y={175.5} size={10} muted delay={0.45} phase="in">
        <Count from={0} to={2} suffix="/3" />
      </Text>
      <Cancel x={498} y={175} />

      <Tag x={50} y={221} delay={0.2}>
        Sync
      </Tag>
      <Text x={118} y={221} size={11.5} delay={0.2}>
        Syncing Apple Ads reports
      </Text>
      <Bar x={356} y={221.5} w={100} from={50} to={75} delay={0.2} />
      <Text x={466} y={221.5} size={10} muted>
        <Count from={2} to={3} suffix="/4" />
      </Text>
      <Cancel x={498} y={221} />

      <Text x={50} y={265} size={14} strong>
        Event history
      </Text>
      <Tag x={50} y={309} tone="warning">
        Manual
      </Tag>
      <Text x={118} y={309} size={11.5}>
        Status changed for 1 keyword(s)
      </Text>
      <Text x={356} y={309} size={11} muted>
        user@mail.com
      </Text>
      <Tag x={498} y={309} tone="success">
        Success
      </Tag>
    </>
  );
}
