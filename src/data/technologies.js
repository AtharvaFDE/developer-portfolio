import { BrainCircuit, Database, Network, Workflow } from "lucide-react";

export const technologies = [
  {
    name: "Database",
    items: [
      {
        name: "MySQL",
        icon: "mysql-icon.svg",
        docsUrl: "https://dev.mysql.com/doc/",
      },
      {
        name: "PostgreSQL",
        icon: "postgresql.svg",
        docsUrl: "https://www.postgresql.org/docs/current/",
      },
      {
        name: "MongoDB",
        icon: "mongodb-icon.svg",
        docsUrl: "https://www.mongodb.com/docs/",
      },
      {
        name: "Apache Cassandra",
        icon: "apache-cassandra.png",
        iconClassName: "technology-item-icon--large",
        docsUrl: "https://cassandra.apache.org/doc/latest/",
      },
      {
        name: "Snowflake",
        icon: "snowflake-icon.svg",
        docsUrl: "https://docs.snowflake.com/",
      },
    ],
  },
  {
    name: "Cloud",
    items: [
      { name: "AWS", icon: "aws.svg", docsUrl: "https://docs.aws.amazon.com/" },
      {
        name: "Azure",
        icon: "azure-icon.svg",
        docsUrl: "https://learn.microsoft.com/en-us/azure/",
      },
      {
        name: "Google Cloud",
        icon: "google-cloud.svg",
        docsUrl: "https://cloud.google.com/docs",
      },
    ],
  },
  {
    name: "Programming & Analytics",
    items: [
      {
        name: "Python",
        icon: "python.svg",
        docsUrl: "https://docs.python.org/3/",
      },
      {
        name: "Python Pandas",
        icon: "pandas-icon.svg",
        docsUrl: "https://pandas.pydata.org/docs/",
      },
      {
        name: "NumPy",
        icon: "numpy.svg",
        docsUrl: "https://numpy.org/doc/stable/",
      },
      {
        name: "Matplotlib",
        icon: "matplotlib.svg",
        docsUrl: "https://matplotlib.org/stable/contents.html",
      },
      {
        name: "Seaborn",
        icon: "seaborn.svg",
        docsUrl: "https://seaborn.pydata.org/",
      },
    ],
  },
  {
    name: "Big Data & Streaming",
    items: [
      {
        name: "Big Data & Hadoop",
        icon: "hadoop.svg",
        docsUrl: "https://hadoop.apache.org/docs/stable/",
      },
      {
        name: "Kafka",
        icon: "kafka-icon.svg",
        docsUrl: "https://kafka.apache.org/documentation/",
      },
      {
        name: "Apache Hive",
        icon: "apache-hive.svg",
        docsUrl: "https://cwiki.apache.org/confluence/display/Hive/LanguageManual",
      },
      {
        name: "PySpark",
        icon: "apache-spark.svg",
        docsUrl: "https://spark.apache.org/docs/latest/api/python/",
      },
      {
        name: "Apache Spark",
        icon: "apache-spark.svg",
        docsUrl: "https://spark.apache.org/docs/latest/",
      },
      {
        name: "Apache Iceberg",
        icon: "apache-iceberg.svg",
        docsUrl: "https://iceberg.apache.org/docs/latest/",
      },
    ],
  },
  {
    name: "Data Platforms",
    items: [
      {
        name: "Databricks",
        icon: "databricks-icon.svg",
        docsUrl: "https://docs.databricks.com/",
      },
      {
        name: "Data Lakes",
        Glyph: Database,
        docsUrl: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
      },
    ],
  },
  {
    name: "Pipelines & Transformation",
    items: [
      {
        name: "Apache Airflow",
        icon: "apache-airflow.svg",
        docsUrl: "https://airflow.apache.org/docs/",
      },
      { name: "dbt", icon: "dbt-icon.svg", docsUrl: "https://docs.getdbt.com/" },
      {
        name: "ETL / ELT",
        Glyph: Workflow,
        docsUrl: "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
      },
    ],
  },
  {
    name: "Data Architecture",
    items: [
      {
        name: "Data Modeling",
        Glyph: Network,
        docsUrl: "https://docs.getdbt.com/docs/build/models",
      },
    ],
  },
  {
    name: "Artificial Intelligence",
    items: [
      {
        name: "AI Fundamentals",
        Glyph: BrainCircuit,
        docsUrl: "https://developers.google.com/machine-learning/crash-course",
      },
    ],
  },
];
