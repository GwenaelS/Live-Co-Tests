import CountCharacters from "./unitaire";

describe("Count same characters in a given string", () => {
    it("aeez : e = 2", () => {
        expect(CountCharacters("aeez", "e")).toBe(2);
    })
})
