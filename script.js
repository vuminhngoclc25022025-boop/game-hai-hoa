document.addEventListener("DOMContentLoaded", () => {
    // Danh sách tọa độ được cung cấp
    const positions = [
        { x: 260, y: 441 }, { x: 346, y: 542 }, { x: 444, y: 546 },
        { x: 527, y: 584 }, { x: 624, y: 712 }, { x: 431, y: 651 },
        { x: 507, y: 698 }, { x: 731, y: 721 }, { x: 812, y: 673 },
        { x: 923, y: 666 }, { x: 719, y: 658 }, { x: 836, y: 605 },
        { x: 983, y: 554 }, { x: 671, y: 592 }, { x: 448, y: 430 },
        { x: 548, y: 497 }, { x: 582, y: 607 }, { x: 667, y: 596 },
        { x: 902, y: 545 }, { x: 667, y: 479 }, { x: 772, y: 456 },
        { x: 837, y: 335 }, { x: 719, y: 323 }, { x: 612, y: 334 }
    ];

    // Trộn ngẫu nhiên các tọa độ
    const shuffledPositions = positions.sort(() => Math.random() - 0.5);

    // Lấy danh sách các bông hoa
    const flowers = document.querySelectorAll(".flower-position");

    // Gán tọa độ ngẫu nhiên cho mỗi bông hoa
    flowers.forEach((flower, index) => {
        if (index < shuffledPositions.length) {
            const { x, y } = shuffledPositions[index];
            flower.style.left = `${x}px`;
            flower.style.top = `${y}px`;
        }
    });
});
