import React from "react";
import { useSelect } from "../runtime";
import { formatDate } from "../ui/primitives";
import { navigate } from "../ui/route";
import { BarChart, LineChart, Stat } from "./charts";
import { PageHead, TeamFilter } from "./shared";

export const InsightsPage = ({ team }: { team: number | null }) => <Insights key={team} team={team} />;

function Insights({ team }: { team: number | null }) {
  const insights = useSelect("insights", team);
  const sum = (field: "created" | "completed") =>
    (insights?.weekly ?? []).reduce((total, week) => total + week[field], 0).toLocaleString();
  return (
    <div className="pages-page">
      <PageHead title="Insights">
        <TeamFilter team={team} onChange={(next) => navigate({ page: "insights", team: next })} />
      </PageHead>
      {!insights ? (
        <p className="pages-note">Loading insights</p>
      ) : (
        <div className="pages-insights">
          <dl className="pages-stats">
            <Stat label="Open issues">{insights.open.toLocaleString()}</Stat>
            <Stat label="Created in 12 weeks">{sum("created")}</Stat>
            <Stat label="Completed in 12 weeks">{sum("completed")}</Stat>
            <Stat label="Median cycle time">
              {insights.cycleDays.toLocaleString(undefined, { maximumFractionDigits: 1 })}{" "}
              {insights.cycleDays === 1 ? "day" : "days"}
            </Stat>
          </dl>
          <LineChart
            title="Issues created and completed per week"
            labels={insights.weekly.map((week) => formatDate(week.at))}
            series={[
              { name: "Created", values: insights.weekly.map((week) => week.created) },
              { name: "Completed", values: insights.weekly.map((week) => week.completed) },
            ]}
          />
          <div className="pages-columns">
            <BarChart title="All issues by status" rows={insights.byStatus} empty="No issues" />
            <BarChart title="All issues by priority" rows={insights.byPriority} empty="No issues" />
            <BarChart
              title="Most open issues by assignee"
              rows={insights.byAssignee}
              total={insights.open}
              empty="No open issues are assigned"
            />
          </div>
        </div>
      )}
    </div>
  );
}
