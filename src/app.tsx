export const App = () => {
  return (
    <>
      <h1>TIME TRACKER</h1>
      <section>
        <h2>Current Pay Period</h2>
        <table className="table-auto">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time Range</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1/1/26</td>
              <td>9:00am - 5:00pm</td>
              <td>8</td>
            </tr>
            <tr>
              <td>1/2/26</td>
              <td>9:00am - 5:00pm</td>
              <td>8</td>
            </tr>
            <tr>
              <td>1/3/26</td>
              <td>9:00am - 5:00pm</td>
              <td>8</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th>Total Hours:</th>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
};
