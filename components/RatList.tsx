//Number 3

import { useState, useEffect } from "react";
import RatService from "../service/RatService";
import type { IRat } from "../interfaces/Irat";

const RatList = () => {
  const [rats, setRats] = useState<IRat[]>([]);
  const [id, setId] = useState<number | null>(null);

  useEffect(() => {
    getAndSetRats();
  }, []);

  const getAndSetRats = async () => {
    const response = await RatService.getAllRats();
    setRats(response);
  };

  //   const getRatJSX = () => {
  //     const ratJSX = rats.map((rat, index) => {
  //       return <p key={"rat" + index}>{rat.name} </p>;
  //     });
  //     return ratJSX;
  //   };
  const getRatJSX = () => {
    return rats.map((rat, index) => (
      <p key={"rat" + index}>
        ID: {rat.id} — Name: {rat.name} — Color: {rat.color} — Can Cook:{" "}
        {rat.canCook ? "Yes" : "No"}
      </p>
    ));
  };
  return (
    <section>
      <h3>Rotteliste</h3>
      {getRatJSX()}
      {/* {getRatId()} */}
    </section>
  );
};

export default RatList;
