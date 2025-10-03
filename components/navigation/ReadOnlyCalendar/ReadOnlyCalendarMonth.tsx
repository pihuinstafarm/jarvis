import { DateTime } from "luxon";
import React, { useCallback, useMemo, useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import ReadOnlyCalenderWeek from "./ReadOnlyCalenderWeek";
import { DateRange } from "@/hooks/useSelectDateRange";
import { useProperties } from "@/store/propertyStore";
import { useDateInfo } from "@/store/dateInfoStore";

interface ReadOnlyCalendarMonthProps {
  date: Date;
  showPrice?: boolean;
  handleClick?: (date: Date) => void;
  selectedDates?: DateRange;
  propertyId?: string;
}

const ReadOnlyCalendarMonth = React.memo(
  ({
    date: _date,
    showPrice,
    handleClick: _handleClick,
    selectedDates,
    propertyId,
  }: ReadOnlyCalendarMonthProps) => {
    const { getDateStatus } = useProperties();
    const { hasMonthData } = useDateInfo();

    // NEW: Month-level data fetching optimization
    useEffect(() => {
      if (propertyId) {
        const date = DateTime.fromJSDate(_date);
        const year = date.year;
        const month = date.month;

        // Check if month data is already cached
        if (!hasMonthData(propertyId, year, month)) {
          // Fetch entire month data once
          getDateStatus(propertyId, _date);
        }
      }
    }, [propertyId, _date, getDateStatus, hasMonthData]);

    const handleClick = (date: Date) => {
      if (date.getMonth() !== _date.getMonth()) return;
      if (_handleClick) _handleClick(date);
    };

    const weekRowDates = useMemo(() => {
      let res = [];

      let date = DateTime.fromJSDate(_date).startOf("month");

      let safetyCounter = 6; // A month cannot have more than 6 week rows
      let iter = date;
      while (safetyCounter--) {
        res.push({ date: iter.toJSDate(), key: iter.toLocaleString() });
        iter = iter.plus({ weeks: 1 }).startOf("week");
        if (iter.month !== date.month) break;
      }

      return res;
    }, [_date]);

    return (
      <View style={styles.calendarContainer}>
        <View style={styles.calendarBody}>
          {weekRowDates.map((d, index) => (
            <ReadOnlyCalenderWeek
              propertyId={propertyId}
              date={d.date}
              showDayHeader={index == 0}
              key={d.key}
              showPrice={showPrice}
              handleClick={handleClick}
              selectedDates={selectedDates}
            />
          ))}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  calendarContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  calendarHeading: {
    display: "flex",
    flexDirection: "row",
    gap: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  calendarBody: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
  },
});

export default ReadOnlyCalendarMonth;
