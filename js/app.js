const salesChart = document.getElementById("salesChart");

new Chart(salesChart, {

    type: "line",

    data: {

        labels: [

            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul"

        ],

        datasets: [

            {

                label: "Revenue",

                data: [

                    12000,
                    19000,
                    15000,
                    23000,
                    26000,
                    24000,
                    32000

                ],

                borderColor:"#3B82F6",

                backgroundColor:"rgba(59,130,246,.15)",

                tension:.4,

                fill:true

            }

        ]

    }

});

const categoryChart = document.getElementById("categoryChart");

new Chart(categoryChart,{

    type:"doughnut",

    data:{

        labels:[

            "Shoes",
            "Clothes",
            "Accessories"

        ],

        datasets:[{

            data:[45,35,20],

            backgroundColor:[

                "#3B82F6",
                "#22C55E",
                "#F59E0B"

            ]

        }]

    }

});