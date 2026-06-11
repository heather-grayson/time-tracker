import {
  eachDayOfInterval,
  eachWeekOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  getDate,
  getMonth,
  getYear,
  isToday,
  isWithinInterval,
  startOfMonth,
} from "date-fns";
import { useEffect, useState } from "react";

export const App = () => {
  const today = new Date();
  const [hours, setHours] = useState<Record<string, number>>({});
  const [subTotal, setSubTotal] = useState<number>(0);
  const [adjustmentValue, setAdjustmentValue] = useState<string>("");
  const [total, setTotal] = useState<number>(0);

  const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const weeksStartDays = eachWeekOfInterval({
    start: startOfMonth(today),
    end: endOfMonth(today),
  });

  const getPayPeriod = () => {
    const currentYear = getYear(today);
    const currentMonth = getMonth(today);
    if (getDate(today) < 16) {
      return {
        start: startOfMonth(today),
        end: new Date(currentYear, currentMonth, 15),
      };
    } else {
      return {
        start: new Date(currentYear, currentMonth, 16),
        end: endOfMonth(today),
      };
    }
  };

  const handleHoursChange = ({
    currentTarget,
  }: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(currentTarget.value);
    setHours((previous) => ({
      ...previous,
      [currentTarget.name]: newValue && newValue >= 0 ? newValue : 0,
    }));
  };

  useEffect(() => {
    setSubTotal(
      Object.values(hours).reduce((sum, currentValue) => sum + currentValue, 0),
    );
  }, [hours]);

  useEffect(() => {
    setTotal(
      parseFloat(adjustmentValue)
        ? subTotal + parseFloat(adjustmentValue)
        : subTotal,
    );
  }, [subTotal, adjustmentValue]);

  return (
    <>
      <header className="p-5 border-b border-gray-200">
        <h1 className="text-2xl font-medium">Hour Tracker</h1>
      </header>
      <section className="px-4 py-5 max-w-5xl mx-auto">
        <h2 className="py-1 text-xl text-center font-medium">
          {format(today, "MMMM") + " " + format(today, "yyyy")}
        </h2>
        <div className="mt-5">
          <div className="grid grid-cols-7 mb-2">
            {weekdays.map((weekday, i) => (
              <h4 key={i} className="text-center text-xs">
                {weekday}
              </h4>
            ))}
          </div>
          <div className="grid row-span-full divide-y divide-gray-200 border border-gray-300 rounded-xl overflow-hidden">
            {/* create a map of all the days in the calendar month */}
            {weeksStartDays.map((weekStartDay, i) => (
              <div
                key={i}
                className="grid grid-cols-7 divide-x divide-gray-200"
              >
                {eachDayOfInterval({
                  start: weekStartDay,
                  end: endOfWeek(weekStartDay),
                }).map((day, j) => {
                  const inPayPeriod = isWithinInterval(day, getPayPeriod());
                  const inCurrentDay = isToday(day);
                  return (
                    <div
                      key={j}
                      className={
                        "p-3 text-xs min-h-25 relative" +
                        `${!inPayPeriod ? " bg-gray-200" : ""}`
                      }
                    >
                      <span
                        className={
                          "p-2 left-0 top-1 relative" +
                          `${inCurrentDay ? " text-white bg-black rounded-full" : ""}` +
                          `${!inPayPeriod ? " text-gray-400" : ""}`
                        }
                      >
                        {format(day, "d")}
                      </span>
                      {inPayPeriod && (
                        <div className="mt-5 mx-5">
                          <input
                            type="number"
                            name={day.toISOString()}
                            value={hours[day.toISOString()]}
                            placeholder="add hours"
                            className="w-full text-center outline-none border-b border-gray-200 hover:border-gray-300 focus:border-gray-400 placeholder:text-gray-300"
                            onChange={handleHoursChange}
                          ></input>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="my-5 grid grid-cols-3 text-center p-5 border border-gray-200 rounded-lg">
          <div className="grid grid-rows-full">
            <h4 className="text-xs text-gray-400">HOURS WORKED</h4>
            <h3 className="mt-2">{subTotal}</h3>
          </div>
          <div className="grid grid-rows-full flex justify-center">
            <div className="max-w-25">
              <h4 className="text-xs text-gray-400">ADJUSTMENT</h4>
              <input
                type="number"
                name="adjustment"
                value={adjustmentValue}
                placeholder="+/- hours"
                className="w-full mt-4 text-center outline-none border-b border-gray-200 hover:border-gray-300 focus:border-gray-400 placeholder:text-gray-300"
                onChange={({ currentTarget }) => {
                  setAdjustmentValue(currentTarget.value);
                }}
              ></input>
            </div>
          </div>
          <div className="grid grid-rows-full">
            <h4 className="text-xs text-gray-400">TOTAL HOURS</h4>
            <h2 className="font-bold mt-2 text-3xl">{total}</h2>
          </div>
        </div>
      </section>
    </>
  );
};
