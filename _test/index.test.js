const { getMax, sum, getMin, sort, searching, getMaxFor } = require("..");

describe('index js', () => {
    it('should pass getMax', () => {
        expect(getMax([2, 3, 4, 5, 6])).toEqual(6);
        expect(getMax([45, 11, 23, 12, 13, 22])).toEqual(45);
        expect(getMax([11, 23, 65, 36, 13, 45])).toEqual(65);

    });


    it('should pass sum', () => {
        expect(sum([1, 2, 3])).toEqual(6);
        expect(sum([2, 2, 2, 4])).toEqual(10);
        expect(sum([10, 20, 22])).toEqual(52);
    });

    it('should pass getMin', () => {
        expect(getMin([2, 3, 4, 5, 6])).toEqual(2);
        expect(getMin([45, 11, 23, 12, 13, 22])).toEqual(11);
        expect(getMin([12, 23, 65, 36, 13, 45])).toEqual(12);
    });

    it('should pass sort', () => {
        expect(sort([2, 1, 3, 7, 4, 5, 8])).toEqual([1, 2, 3, 4, 5, 7, 8]);
    });


    it('should get index on search function', () => {
        expect(searching([2, 3, 4, 5, 6, 8], 4)).toEqual(2);
        expect(searching([45, 11, 23, 12, 13, 22], 23)).toEqual(2);
        expect(searching([12, 23, 65, 36, 13, 45], 65)).toEqual(2);

    });

    it('should pass getMaxFor', () => {
        expect(getMaxFor([2, 3, 4, 5, 6])).toEqual(6);
        expect(getMaxFor([45, 11, 23, 12, 13, 22])).toEqual(45);
        expect(getMaxFor([11, 23, 65, 36, 13, 45])).toEqual(65);

    });
})

